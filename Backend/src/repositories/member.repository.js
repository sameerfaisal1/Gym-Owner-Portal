/**
 * Member repository — CRUD plus search/filter against the `members` table.
 * List queries join the current-month payment so the UI can show red/green fee status.
 */
import { query } from "../config/db.js";

function buildFilters({ search, status, membershipType, feeStatus }) {
  const where = [];
  const params = {};

  if (search) {
    where.push(
      "(m.full_name LIKE :search OR m.email LIKE :search OR m.phone LIKE :search)"
    );
    params.search = `%${search}%`;
  }
  if (status) {
    where.push("m.status = :status");
    params.status = status;
  }
  if (membershipType) {
    where.push("m.membership_type = :membershipType");
    params.membershipType = membershipType;
  }
  if (feeStatus === "paid") {
    where.push("p.id IS NOT NULL AND p.status = 'paid'");
  } else if (feeStatus === "unpaid") {
    where.push("(p.id IS NULL OR p.status <> 'paid')");
  }

  return {
    clause: where.length ? `WHERE ${where.join(" AND ")}` : "",
    params,
  };
}

export const memberRepository = {
  async findAll(filters = {}) {
    const { clause, params } = buildFilters(filters);
    params.month = filters.month;
    return query(
      `SELECT m.*,
              p.id AS payment_id,
              p.amount,
              p.payment_date,
              p.method,
              p.status AS payment_status,
              CASE
                WHEN p.id IS NOT NULL AND p.status = 'paid' THEN 'paid'
                ELSE 'unpaid'
              END AS fee_status
       FROM members m
       LEFT JOIN payments p
         ON p.member_id = m.id
        AND p.payment_month = :month
       ${clause}
       ORDER BY m.created_at DESC`,
      params
    );
  },

  findById(id) {
    return query("SELECT * FROM members WHERE id = :id LIMIT 1", { id }).then(
      (rows) => rows[0] || null
    );
  },

  findByEmail(email) {
    if (!email) return Promise.resolve(null);
    return query("SELECT * FROM members WHERE email = :email LIMIT 1", { email }).then(
      (rows) => rows[0] || null
    );
  },

  findByPhone(phone) {
    return query("SELECT * FROM members WHERE phone = :phone LIMIT 1", { phone }).then(
      (rows) => rows[0] || null
    );
  },

  async create(data) {
    const result = await query(
      `INSERT INTO members
        (full_name, email, phone, gender, date_of_birth, join_date, membership_type,
         monthly_fee, status, address, emergency_contact, notes)
       VALUES
        (:fullName, :email, :phone, :gender, :dateOfBirth, :joinDate, :membershipType,
         :monthlyFee, :status, :address, :emergencyContact, :notes)`,
      data
    );
    return this.findById(result.insertId);
  },

  async update(id, data) {
    await query(
      `UPDATE members SET
         full_name = :fullName,
         email = :email,
         phone = :phone,
         gender = :gender,
         date_of_birth = :dateOfBirth,
         join_date = :joinDate,
         membership_type = :membershipType,
         monthly_fee = :monthlyFee,
         status = :status,
         address = :address,
         emergency_contact = :emergencyContact,
         notes = :notes
       WHERE id = :id`,
      { ...data, id }
    );
    return this.findById(id);
  },

  remove(id) {
    return query("DELETE FROM members WHERE id = :id", { id });
  },
};
