import express from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { pool } from "../config/db.js";

const router = express.Router();

// Register tenant + admin
router.post("/register", async (req, res) => {
  const { tenantName, email, password } = req.body;

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const tenantResult = await client.query(
      `INSERT INTO tenants (name) VALUES ($1) RETURNING id`,
      [tenantName]
    );

    const passwordHash = await bcrypt.hash(password, 10);

    const userResult = await client.query(
      `INSERT INTO users (tenant_id, email, password_hash, role)
       VALUES ($1, $2, $3, 'ADMIN')
       RETURNING id`,
      [tenantResult.rows[0].id, email, passwordHash]
    );

    await client.query("COMMIT");

    res.status(201).json({ message: "Tenant created" });
  } catch (err) {
    await client.query("ROLLBACK");
    res.status(400).json({ error: err.message });
  } finally {
    client.release();
  }
});

// Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const { rows } = await pool.query(
    `SELECT id, tenant_id, password_hash, role
     FROM users
     WHERE email = $1`,
    [email]
  );

  if (!rows.length) return res.sendStatus(401);

  const user = rows[0];
  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.sendStatus(401);

  const token = jwt.sign(
    {
      userId: user.id,
      tenantId: user.tenant_id,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: "1h" }
  );

  res.json({ token });
});

export default router;