/**
 * Database bootstrap.
 *
 * On server start we:
 *  1. Create the gym_app database if it does not exist
 *  2. Create tables (admins, settings, members, payments)
 *  3. Add any new columns to tables that already exist from a previous run
 *  4. Seed a default gym owner + sample members/payments so the dashboard is usable
 *
 * Default owner login (change after first login from Settings):
 *   email:    owner@musclemania.gym
 *   password: Admin@123
 */
import bcrypt from "bcryptjs";
import { bootstrapPool, pool } from "../config/db.js";
import { env } from "../config/env.js";

export async function initializeDatabase() {
  await bootstrapPool.query(
    `CREATE DATABASE IF NOT EXISTS \`${env.db.name}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );

  await pool.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(160) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS gym_settings (
      id INT UNSIGNED PRIMARY KEY,
      gym_name VARCHAR(160) NOT NULL,
      address VARCHAR(255) DEFAULT NULL,
      phone VARCHAR(40) DEFAULT NULL,
      email VARCHAR(160) DEFAULT NULL,
      default_monthly_fee DECIMAL(10, 2) NOT NULL DEFAULT 3000.00,
      currency VARCHAR(8) NOT NULL DEFAULT 'PKR',
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS members (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      full_name VARCHAR(160) NOT NULL,
      email VARCHAR(160) DEFAULT NULL,
      phone VARCHAR(40) NOT NULL,
      gender ENUM('male', 'female', 'other') NOT NULL DEFAULT 'male',
      date_of_birth DATE DEFAULT NULL,
      join_date DATE NOT NULL,
      membership_type ENUM('basic', 'standard', 'premium') NOT NULL DEFAULT 'standard',
      monthly_fee DECIMAL(10, 2) NOT NULL,
      status ENUM('active', 'inactive') NOT NULL DEFAULT 'active',
      address VARCHAR(255) DEFAULT NULL,
      emergency_contact VARCHAR(80) DEFAULT NULL,
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS payments (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      member_id INT UNSIGNED NOT NULL,
      amount DECIMAL(10, 2) NOT NULL,
      payment_month CHAR(7) NOT NULL COMMENT 'YYYY-MM billed month',
      payment_date DATE NOT NULL,
      method ENUM('cash', 'card', 'bank_transfer') NOT NULL DEFAULT 'cash',
      status ENUM('paid', 'pending') NOT NULL DEFAULT 'paid',
      notes VARCHAR(255) DEFAULT NULL,
      confirmed_at TIMESTAMP NULL DEFAULT NULL COMMENT 'Owner double-checked this fee',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
      UNIQUE KEY unique_member_month (member_id, payment_month),
      CONSTRAINT fk_payments_member
        FOREIGN KEY (member_id) REFERENCES members(id)
        ON DELETE CASCADE
    )
  `);

  // Existing databases already have these tables; add any new columns without dropping data.
  await ensureColumn(
    "payments",
    "confirmed_at",
    "confirmed_at TIMESTAMP NULL DEFAULT NULL COMMENT 'Owner double-checked this fee'"
  );

  await seedIfEmpty();
}

async function ensureColumn(table, column, definition) {
  const [rows] = await pool.query(
    `SELECT COLUMN_NAME
     FROM INFORMATION_SCHEMA.COLUMNS
     WHERE TABLE_SCHEMA = DATABASE()
       AND TABLE_NAME = :tableName
       AND COLUMN_NAME = :columnName`,
    { tableName: table, columnName: column }
  );
  if (rows.length === 0) {
    await pool.query(`ALTER TABLE \`${table}\` ADD COLUMN ${definition}`);
  }
}

async function seedIfEmpty() {
  const [adminRows] = await pool.query("SELECT id FROM admins LIMIT 1");
  if (adminRows.length === 0) {
    const passwordHash = await bcrypt.hash("Admin@123", 10);
    await pool.query(
      `INSERT INTO admins (name, email, password_hash)
       VALUES (:name, :email, :passwordHash)`,
      {
        name: "Gym Owner",
        email: "owner@musclemania.gym",
        passwordHash,
      }
    );
  }

  const [settingRows] = await pool.query("SELECT id FROM gym_settings WHERE id = 1");
  if (settingRows.length === 0) {
    await pool.query(
      `INSERT INTO gym_settings (id, gym_name, address, phone, email, default_monthly_fee, currency)
       VALUES (1, :gymName, :address, :phone, :email, :fee, :currency)`,
      {
        gymName: "Muscle Mania Gym",
        address: "Main Boulevard, Lahore",
        phone: "0300-0000000",
        email: "hello@musclemania.gym",
        fee: 3000,
        currency: "PKR",
      }
    );
  }

  const [memberRows] = await pool.query("SELECT id FROM members LIMIT 1");
  if (memberRows.length > 0) return;

  const sampleMembers = [
    ["Ali Hassan", "ali.hassan@email.com", "0301-1111111", "male", "1996-04-12", "2025-11-02", "premium", 4500, "active", "Gulberg, Lahore", "0321-5551111"],
    ["Sara Khan", "sara.khan@email.com", "0302-2222222", "female", "1999-08-21", "2026-01-15", "standard", 3000, "active", "DHA, Lahore", "0321-5552222"],
    ["Usman Raza", "usman.raza@email.com", "0303-3333333", "male", "1992-01-09", "2025-09-10", "basic", 2000, "active", "Johar Town", "0321-5553333"],
    ["Ayesha Malik", "ayesha.malik@email.com", "0304-4444444", "female", "1998-12-03", "2026-03-01", "premium", 4500, "active", "Bahria Town", "0321-5554444"],
    ["Hamza Sheikh", "hamza.sheikh@email.com", "0305-5555555", "male", "2001-06-18", "2026-05-20", "standard", 3000, "active", "Model Town", "0321-5555555"],
    ["Fatima Noor", "fatima.noor@email.com", "0306-6666666", "female", "1995-02-27", "2025-12-12", "standard", 3000, "inactive", "Cantt, Lahore", "0321-5556666"],
    ["Bilal Ahmed", "bilal.ahmed@email.com", "0307-7777777", "male", "1990-10-05", "2026-02-08", "premium", 4500, "active", "Askari 11", "0321-5557777"],
    ["Hina Qureshi", "hina.qureshi@email.com", "0308-8888888", "female", "1997-07-14", "2026-06-11", "basic", 2000, "active", "Garden Town", "0321-5558888"],
  ];

  for (const m of sampleMembers) {
    await pool.query(
      `INSERT INTO members
        (full_name, email, phone, gender, date_of_birth, join_date, membership_type, monthly_fee, status, address, emergency_contact)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      m
    );
  }

  // Mark some members as paid for the current month and a couple of past months
  // so the dashboard "paid vs unpaid" widgets have real data.
  const now = new Date();
  const currentMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const last = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const lastMonth = `${last.getFullYear()}-${String(last.getMonth() + 1).padStart(2, "0")}`;

  const [members] = await pool.query("SELECT id, monthly_fee FROM members WHERE status = 'active' ORDER BY id");

  // First 4 active members paid this month; last month almost everyone paid.
  for (const [index, member] of members.entries()) {
    if (index < 4) {
      await pool.query(
        `INSERT INTO payments (member_id, amount, payment_month, payment_date, method, status, confirmed_at)
         VALUES (?, ?, ?, CURDATE(), 'cash', 'paid', NOW())`,
        [member.id, member.monthly_fee, currentMonth]
      );
    }
    await pool.query(
      `INSERT INTO payments (member_id, amount, payment_month, payment_date, method, status, confirmed_at)
       VALUES (?, ?, ?, DATE_SUB(CURDATE(), INTERVAL 1 MONTH), 'card', 'paid', DATE_SUB(NOW(), INTERVAL 1 MONTH))`,
      [member.id, member.monthly_fee, lastMonth]
    );
  }
}
