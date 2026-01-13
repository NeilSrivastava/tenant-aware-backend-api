import express from "express";
import { authMiddleware } from "../middlewares/auth.js";
import { tenantMiddleware } from "../middlewares/tenant.js";
import { getProjectsByTenant } from "../services/project.service.js";

const router = express.Router();

router.get(
  "/projects",
  authMiddleware,
  tenantMiddleware,
  async (req, res) => {
    const projects = await getProjectsByTenant(req.tenantId);
    res.json(projects);
  }
);

export default router;
