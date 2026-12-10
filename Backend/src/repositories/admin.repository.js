/**
 * Admin repository — the only layer that talks to the `admins` table.
 */
import { query } from "../config/db.js";

export const adminRepository = {
  findByEmail(email) {
    return query("SELECT * FROM admins WHERE email = :email LIMIT 1", {
      email,
    }).then((rows) => rows[0] || null);
  },

  findById(id) {
    return query(
      "SELECT id, name, email, created_at, updated_at FROM admins WHERE id = :id LIMIT 1",
      { id },
    ).then((rows) => rows[0] || null);
  },

  async updateProfile(id, { name, email }) {
    await query(
      "UPDATE admins SET name = :name, email = :email WHERE id = :id",
      {
        id,
        name,
        email,
      },
    );
    return this.findById(id);
  },

  forgotPassword(email, passwordHash) {
    return query(
      "UPDATE ADMINS SET password_hash = :passwordHash, updated_at = CURRENT_TIMESTAMP WHERE email = :email",
      {
        email,
        passwordHash,
      },
    );
  },

  updatePassword(id, passwordHash) {
    return query(
      "UPDATE admins SET password_hash = :passwordHash WHERE id = :id",
      {
        id,
        passwordHash,
      },
    );
  },
};
