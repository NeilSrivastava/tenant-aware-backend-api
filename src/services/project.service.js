import { pool } from "../config/db.js";

export async function getProjectsByTenant(tenantId) {
  const { rows } = await pool.query(
    `SELECT id, name, description
     FROM projects
     WHERE tenant_id = $1`,
    [tenantId]
  );
  return rows;
}
