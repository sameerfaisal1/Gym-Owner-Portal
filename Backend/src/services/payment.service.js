/**
 * Payment service — record, update, and list monthly fees.
 * Also exposes paid / unpaid member lists for the current (or any) month.
 */
import { AppError } from "../utils/AppError.js";
import { paymentRepository } from "../repositories/payment.repository.js";
import { memberRepository } from "../repositories/member.repository.js";

const METHODS = ["cash", "card", "bank_transfer"];
const STATUSES = ["paid", "pending"];

export function currentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function toClient(row) {
  if (!row) return null;
  return {
    id: row.id,
    memberId: row.member_id,
    fullName: row.full_name,
    phone: row.phone,
    membershipType: row.membership_type,
    memberMonthlyFee:
      row.member_monthly_fee != null
        ? Number(row.member_monthly_fee)
        : undefined,
    amount: Number(row.amount),
    paymentMonth: row.payment_month,
    paymentDate: row.payment_date,
    method: row.method,
    status: row.status,
    notes: row.notes,
    confirmedAt: row.confirmed_at,
    createdAt: row.created_at,
  };
}

function validatePayment(data) {
  if (!data.memberId) throw new AppError("Member is required", 400);
  if (!data.paymentMonth || !/^\d{4}-\d{2}$/.test(data.paymentMonth)) {
    throw new AppError("Payment month must be YYYY-MM", 400);
  }
  if (!data.paymentDate) throw new AppError("Payment date is required", 400);
  if (Number.isNaN(data.amount) || data.amount <= 0) {
    throw new AppError("Amount must be greater than 0", 400);
  }
  if (!METHODS.includes(data.method))
    throw new AppError("Invalid payment method", 400);
  if (!STATUSES.includes(data.status))
    throw new AppError("Invalid payment status", 400);
}

export const paymentService = {
  async list(filters) {
    const rows = await paymentRepository.findAll(filters);
    return rows.map(toClient);
  },

  async getById(id) {
    const row = await paymentRepository.findById(id);
    if (!row) throw new AppError("Payment not found", 404);
    return toClient(row);
  },

  /**
   * Returns two lists the owner asked for:
   *  - paid: active members who paid for the month
   *  - unpaid: active members who have not
   */
  async monthStatus(month = currentMonth()) {
    const [paid, unpaid] = await Promise.all([
      paymentRepository.findPaidMembers(month),
      paymentRepository.findUnpaidMembers(month),
    ]);

    return {
      month,
      paid: paid.map((m) => ({
        id: m.id,
        fullName: m.full_name,
        phone: m.phone,
        membershipType: m.membership_type,
        monthlyFee: Number(m.monthly_fee),
        amount: Number(m.amount),
        paymentDate: m.payment_date,
        method: m.method,
        paymentId: m.payment_id,
        feeStatus: "paid",
      })),
      unpaid: unpaid.map((m) => ({
        id: m.id,
        fullName: m.full_name,
        phone: m.phone,
        membershipType: m.membership_type,
        monthlyFee: Number(m.monthly_fee),
        joinDate: m.join_date,
        feeStatus: "unpaid",
      })),
    };
  },

  async create(body) {
    const member = await memberRepository.findById(body.memberId);
    if (!member) throw new AppError("Member not found", 404);

    const data = {
      memberId: Number(body.memberId),
      amount: Number(body.amount ?? member.monthly_fee),
      paymentMonth: body.paymentMonth || currentMonth(),
      paymentDate: body.paymentDate || new Date().toISOString().slice(0, 10),
      method: body.method || "cash",
      status: body.status || "paid",
      notes: body.notes?.trim() || null,
      confirmedAt: (body.status || "paid") === "paid" ? new Date() : null,
    };
    validatePayment(data);

    const duplicate = await paymentRepository.findByMemberAndMonth(
      data.memberId,
      data.paymentMonth,
    );
    if (duplicate) {
      throw new AppError(
        "This member already has a payment for that month",
        409,
      );
    }

    return toClient(await paymentRepository.create(data));
  },

  async update(id, body) {
    const existing = await paymentRepository.findById(id);
    if (!existing) throw new AppError("Payment not found", 404);

    const data = {
      amount: Number(body.amount ?? existing.amount),
      paymentMonth: body.paymentMonth || existing.payment_month,
      paymentDate: body.paymentDate || existing.payment_date,
      method: body.method || existing.method,
      status: body.status || existing.status,
      notes:
        body.notes !== undefined ? body.notes?.trim() || null : existing.notes,
      confirmedAt:
        (body.status || existing.status) === "paid"
          ? existing.confirmed_at || new Date()
          : null,
    };
    validatePayment({ ...data, memberId: existing.member_id });

    if (data.paymentMonth !== existing.payment_month) {
      const duplicate = await paymentRepository.findByMemberAndMonth(
        existing.member_id,
        data.paymentMonth,
      );
      if (duplicate && duplicate.id !== Number(id)) {
        throw new AppError(
          "This member already has a payment for that month",
          409,
        );
      }
    }

    return toClient(await paymentRepository.update(id, data));
  },

  async remove(id) {
    const existing = await paymentRepository.findById(id);
    if (!existing) throw new AppError("Payment not found", 404);
    await paymentRepository.remove(id);
    return { message: "Payment deleted" };
  },
};
