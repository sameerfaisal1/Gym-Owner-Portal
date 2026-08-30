/**
 * Settings service — gym profile used across the admin UI (name, default fee, currency).
 */
import { AppError } from "../utils/AppError.js";
import { settingsRepository } from "../repositories/settings.repository.js";

function toClient(row) {
  if (!row) return null;
  return {
    gymName: row.gym_name,
    address: row.address,
    phone: row.phone,
    email: row.email,
    defaultMonthlyFee: Number(row.default_monthly_fee),
    currency: row.currency,
  };
}

export const settingsService = {
  async get() {
    const row = await settingsRepository.get();
    if (!row) throw new AppError("Settings not found", 404);
    return toClient(row);
  },

  async update(body) {
    if (!body.gymName?.trim()) throw new AppError("Gym name is required", 400);
    const fee = Number(body.defaultMonthlyFee);
    if (Number.isNaN(fee) || fee < 0) {
      throw new AppError("Default monthly fee must be a valid number", 400);
    }

    const row = await settingsRepository.update({
      gymName: body.gymName.trim(),
      address: body.address?.trim() || null,
      phone: body.phone?.trim() || null,
      email: body.email?.trim() || null,
      defaultMonthlyFee: fee,
      currency: body.currency?.trim() || "PKR",
    });
    return toClient(row);
  },
};
