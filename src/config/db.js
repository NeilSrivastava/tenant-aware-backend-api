import pkg from "pg";
import "dotenv/config";
const { Pool } = pkg;

console.log("DB URL AT RUNTIME:", process.env.DATABASE_URL);

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false }
});