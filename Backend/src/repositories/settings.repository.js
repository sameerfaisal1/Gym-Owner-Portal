/**
 * Settings repository — single-row gym_settings table (id = 1).
 */
import { query } from "../config/db.js";

export const settingsRepository = {
  get() {
    return query("SELECT * FROM gym_settings WHERE id = 1 LIMIT 1").then(
      (rows) => rows[0] || null
    );
  },

  async update(data) {
    await query(
      `UPDATE gym_settings
       SET gym_name = :gymName,
           address = :address,
           phone = :phone,
           email = :email,
           default_monthly_fee = :defaultMonthlyFee,
           currency = :currency
       WHERE id = 1`,
      data
    );
    return this.get();
  },
};
