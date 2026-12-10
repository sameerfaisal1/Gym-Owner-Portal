/**
 * Auth service — login, current user, profile and password updates.
 * Controllers never hash passwords or talk to JWT; this layer does.
 */
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { AppError } from "../utils/AppError.js";
import { adminRepository } from "../repositories/admin.repository.js";

function signToken(admin) {
  return jwt.sign({ id: admin.id, email: admin.email }, env.jwt.secret, {
    expiresIn: env.jwt.expiresIn,
  });
}

function publicAdmin(admin) {
  return { id: admin.id, name: admin.name, email: admin.email };
}

export const authService = {
  async login(email, password) {
    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    const admin = await adminRepository.findByEmail(email.trim().toLowerCase());
    if (!admin) throw new AppError("Invalid email or password", 401);

    const ok = await bcrypt.compare(password, admin.password_hash);
    if (!ok) throw new AppError("Invalid email or password", 401);

    return {
      token: signToken(admin),
      admin: publicAdmin(admin),
    };
  },

  async me(id) {
    const admin = await adminRepository.findById(id);
    if (!admin) throw new AppError("Account not found", 404);
    return publicAdmin(admin);
  },

  async updateProfile(id, { name, email }) {
    if (!name?.trim() || !email?.trim()) {
      throw new AppError("Name and email are required", 400);
    }

<<<<<<< HEAD
    const existing = await adminRepository.findByEmail(
      email.trim().toLowerCase(),
    );
=======
    const existing = await adminRepository.findByEmail(email.trim().toLowerCase());
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
    if (existing && existing.id !== id) {
      throw new AppError("That email is already in use", 409);
    }

    const admin = await adminRepository.updateProfile(id, {
      name: name.trim(),
      email: email.trim().toLowerCase(),
    });
    return publicAdmin(admin);
  },

<<<<<<< HEAD
  async forgotPassword(email, password) {
    debugger;
    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    const admin = await adminRepository.findByEmail(email.trim().toLowerCase());
    if (!admin) throw new AppError("Invalid email or password", 401);

    const passwordHash = await bcrypt.hash(password, 10);
    await adminRepository.forgotPassword(admin.email, passwordHash);
    return { message: "Password reset successfully" };
  },

=======
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
  async updatePassword(id, { currentPassword, newPassword }) {
    if (!currentPassword || !newPassword) {
      throw new AppError("Current and new passwords are required", 400);
    }
    if (newPassword.length < 6) {
      throw new AppError("New password must be at least 6 characters", 400);
    }

    const admin = await adminRepository.findByEmail(
<<<<<<< HEAD
      (await adminRepository.findById(id))?.email,
=======
      (await adminRepository.findById(id))?.email
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
    );
    if (!admin) throw new AppError("Account not found", 404);

    const ok = await bcrypt.compare(currentPassword, admin.password_hash);
    if (!ok) throw new AppError("Current password is incorrect", 401);

    const passwordHash = await bcrypt.hash(newPassword, 10);
    await adminRepository.updatePassword(id, passwordHash);
    return { message: "Password updated" };
  },
};
