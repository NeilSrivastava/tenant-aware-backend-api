import { pool } from "../config/db.js";

export async function createProject(name, tenantId, userId) {
  const result = await pool.query(
    `INSERT INTO projects (name, tenant_id, created_by)
     VALUES ($1, $2, $3)
     RETURNING id, name`,
    [name, tenantId, userId]
  );
  return result.rows[0];
}

export async function getProjects(tenantId) {
  const result = await pool.query(
    "SELECT id, name FROM projects WHERE tenant_id = $1",
    [tenantId]
  );
  return result.rows;
}