/**
 * MySQL connection pool.
 *
 * Two pools are used:
 *  - bootstrapPool: connects without a database so we can CREATE DATABASE IF NOT EXISTS
 *  - pool: the app pool used by all repositories
 */
import mysql from "mysql2/promise";
import { env } from "./env.js";

const sharedOptions = {
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true,
  dateStrings: true,
};

export const bootstrapPool = mysql.createPool(sharedOptions);

export const pool = mysql.createPool({
  ...sharedOptions,
  database: env.db.name,
});

/** Helper used by repositories: run a query and return [rows, fields]. */
export async function query(sql, params = {}) {
  const [rows] = await pool.query(sql, params);
  return rows;
}
