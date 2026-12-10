/**
 * Server entry point.
 * Initializes MySQL tables (and seed data on first run), then starts Express.
 * Existing tables are left in place; new columns are added automatically.
 * Edit Backend/.env if the API cannot connect to MySQL.
 */
import { env } from "./config/env.js";
import { initializeDatabase } from "./database/schema.js";
import app from "./app.js";

async function start() {
  try {
    await initializeDatabase();
    app.listen(env.port, () => {
      console.log(`Gym API listening on http://localhost:${env.port}`);
      console.log("Default owner login: owner@musclemania.gym / Admin@123");
    });
  } catch (err) {
    console.error("Failed to start server. Check MySQL credentials in Backend/.env");
    console.error(err.message);
    process.exit(1);
  }
}

start();
