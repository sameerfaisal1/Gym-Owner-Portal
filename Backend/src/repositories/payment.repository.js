/**
 * Payment repository — monthly fee records and paid/unpaid lookups.
 *
 * A payment is unique per (member_id, payment_month). That lets the owner
 * see exactly who has settled the current month and who has not.
 */
import { query } from "../config/db.js";

export const paymentRepository = {
  findAll({ month, status, memberId } = {}) {
    const where = [];
    const params = {};

    if (month) {
      where.push("p.payment_month = :month");
      params.month = month;
    }
    if (status) {
      where.push("p.status = :status");
      params.status = status;
    }
    if (memberId) {
      where.push("p.member_id = :memberId");
      params.memberId = memberId;
    }

    const clause = where.length ? `WHERE ${where.join(" AND ")}` : "";

    return query(
      `SELECT p.*, m.full_name, m.phone, m.membership_type, m.monthly_fee AS member_monthly_fee
       FROM payments p
       JOIN members m ON m.id = p.member_id
       ${clause}
       ORDER BY p.payment_date DESC, p.id DESC`,
      params
    );
  },

  findById(id) {
    return query(
      `SELECT p.*, m.full_name, m.phone
       FROM payments p
       JOIN members m ON m.id = p.member_id
       WHERE p.id = :id LIMIT 1`,
      { id }
    ).then((rows) => rows[0] || null);
  },

  findByMemberAndMonth(memberId, paymentMonth) {
    return query(
      `SELECT * FROM payments
       WHERE member_id = :memberId AND payment_month = :paymentMonth
       LIMIT 1`,
      { memberId, paymentMonth }
    ).then((rows) => rows[0] || null);
  },

  findByMember(memberId) {
    return query(
      `SELECT * FROM payments WHERE member_id = :memberId ORDER BY payment_month DESC`,
      { memberId }
    );
  },

  async create(data) {
    const result = await query(
      `INSERT INTO payments
        (member_id, amount, payment_month, payment_date, method, status, notes, confirmed_at)
       VALUES
        (:memberId, :amount, :paymentMonth, :paymentDate, :method, :status, :notes, :confirmedAt)`,
      data
    );
    return this.findById(result.insertId);
  },

  async update(id, data) {
    await query(
      `UPDATE payments SET
         amount = :amount,
         payment_month = :paymentMonth,
         payment_date = :paymentDate,
         method = :method,
         status = :status,
         notes = :notes,
         confirmed_at = :confirmedAt
       WHERE id = :id`,
      { ...data, id }
    );
    return this.findById(id);
  },

  remove(id) {
    return query("DELETE FROM payments WHERE id = :id", { id });
  },

  /** Active members who already have a paid record for the given YYYY-MM. */
  findPaidMembers(month) {
    return query(
      `SELECT m.*, p.id AS payment_id, p.amount, p.payment_date, p.method
       FROM members m
       JOIN payments p ON p.member_id = m.id
         AND p.payment_month = :month
         AND p.status = 'paid'
       WHERE m.status = 'active'
       ORDER BY m.full_name`,
      { month }
    );
  },

  /** Active members with no paid record for the given YYYY-MM. */
  findUnpaidMembers(month) {
    return query(
      `SELECT m.*
       FROM members m
       WHERE m.status = 'active'
         AND NOT EXISTS (
           SELECT 1 FROM payments p
           WHERE p.member_id = m.id
             AND p.payment_month = :month
             AND p.status = 'paid'
         )
       ORDER BY m.full_name`,
      { month }
    );
  },
};
