/**
 * Member service — validates payloads then delegates persistence to the repository.
 */
import { AppError } from "../utils/AppError.js";
import { memberRepository } from "../repositories/member.repository.js";
import { paymentRepository } from "../repositories/payment.repository.js";
import { settingsRepository } from "../repositories/settings.repository.js";

function billedMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

const MEMBERSHIP_TYPES = ["basic", "standard", "premium"];
const STATUSES = ["active", "inactive"];
const GENDERS = ["male", "female", "other"];

function normalizeMember(body) {
  return {
    fullName: body.fullName?.trim(),
    email: body.email?.trim()?.toLowerCase() || null,
    phone: body.phone?.trim(),
    gender: body.gender || "male",
    dateOfBirth: body.dateOfBirth || null,
    joinDate: body.joinDate,
    membershipType: body.membershipType || "standard",
    monthlyFee: Number(body.monthlyFee),
    status: body.status || "active",
    address: body.address?.trim() || null,
    emergencyContact: body.emergencyContact?.trim() || null,
    notes: body.notes?.trim() || null,
  };
}

function validateMember(data, { isCreate = false } = {}) {
  if (!data.fullName) throw new AppError("Full name is required", 400);
  if (!data.phone) throw new AppError("Phone number is required", 400);
  if (!data.joinDate) throw new AppError("Join date is required", 400);
  if (!GENDERS.includes(data.gender)) throw new AppError("Invalid gender", 400);
  if (!MEMBERSHIP_TYPES.includes(data.membershipType)) {
    throw new AppError("Invalid membership type", 400);
  }
  if (!STATUSES.includes(data.status)) throw new AppError("Invalid status", 400);
  if (Number.isNaN(data.monthlyFee) || data.monthlyFee < 0) {
    throw new AppError("Monthly fee must be a valid number", 400);
  }
  if (isCreate && !data.joinDate) throw new AppError("Join date is required", 400);
}

function toClient(member) {
  if (!member) return null;
  return {
    id: member.id,
    fullName: member.full_name,
    email: member.email,
    phone: member.phone,
    gender: member.gender,
    dateOfBirth: member.date_of_birth,
    joinDate: member.join_date,
    membershipType: member.membership_type,
    monthlyFee: Number(member.monthly_fee),
    status: member.status,
    address: member.address,
    emergencyContact: member.emergency_contact,
    notes: member.notes,
    createdAt: member.created_at,
    updatedAt: member.updated_at,
    feeStatus: member.fee_status || "unpaid",
    // Extra fields attached when joining payments
    paymentId: member.payment_id ?? undefined,
    amount: member.amount != null ? Number(member.amount) : undefined,
    paymentDate: member.payment_date,
    method: member.method,
  };
}

export const memberService = {
  async list(filters = {}) {
    const month = filters.month || billedMonth();
    const rows = await memberRepository.findAll({ ...filters, month });
    return rows.map(toClient);
  },

  async getById(id) {
    const member = await memberRepository.findById(id);
    if (!member) throw new AppError("Member not found", 404);

    const payments = await paymentRepository.findByMember(id);
    const month = billedMonth();
    const paidThisMonth = payments.some(
      (p) => p.payment_month === month && p.status === "paid"
    );
    return {
      ...toClient({ ...member, fee_status: paidThisMonth ? "paid" : "unpaid" }),
      payments: payments.map((p) => ({
        id: p.id,
        amount: Number(p.amount),
        paymentMonth: p.payment_month,
        paymentDate: p.payment_date,
        method: p.method,
        status: p.status,
        notes: p.notes,
        confirmedAt: p.confirmed_at,
      })),
    };
  },

  async create(body) {
    const data = normalizeMember(body);
    if (!data.joinDate) {
      data.joinDate = new Date().toISOString().slice(0, 10);
    }
    if (!data.monthlyFee) {
      const settings = await settingsRepository.get();
      data.monthlyFee = Number(settings?.default_monthly_fee || 3000);
    }
    validateMember(data, { isCreate: true });

    const byPhone = await memberRepository.findByPhone(data.phone);
    if (byPhone) throw new AppError("A member with this phone already exists", 409);

    if (data.email) {
      const byEmail = await memberRepository.findByEmail(data.email);
      if (byEmail) throw new AppError("A member with this email already exists", 409);
    }

    return toClient(await memberRepository.create(data));
  },

  async update(id, body) {
    const existing = await memberRepository.findById(id);
    if (!existing) throw new AppError("Member not found", 404);

    const data = normalizeMember({
      fullName: body.fullName ?? existing.full_name,
      email: body.email !== undefined ? body.email : existing.email,
      phone: body.phone ?? existing.phone,
      gender: body.gender ?? existing.gender,
      dateOfBirth: body.dateOfBirth ?? existing.date_of_birth,
      joinDate: body.joinDate ?? existing.join_date,
      membershipType: body.membershipType ?? existing.membership_type,
      monthlyFee: body.monthlyFee ?? existing.monthly_fee,
      status: body.status ?? existing.status,
      address: body.address !== undefined ? body.address : existing.address,
      emergencyContact:
        body.emergencyContact !== undefined
          ? body.emergencyContact
          : existing.emergency_contact,
      notes: body.notes !== undefined ? body.notes : existing.notes,
    });
    validateMember(data);

    const byPhone = await memberRepository.findByPhone(data.phone);
    if (byPhone && byPhone.id !== Number(id)) {
      throw new AppError("A member with this phone already exists", 409);
    }

    return toClient(await memberRepository.update(id, data));
  },

  async remove(id) {
    const existing = await memberRepository.findById(id);
    if (!existing) throw new AppError("Member not found", 404);
    await memberRepository.remove(id);
    return { message: "Member deleted" };
  },
};
