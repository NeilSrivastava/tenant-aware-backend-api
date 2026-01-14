import express from "express";
import { authenticate } from "../middlewares/auth.js";
import { requireTenant } from "../middlewares/tenant.js";
import {
  createProject,
  getProjects
} from "../services/project.service.js";

const router = express.Router();

/**
 * Create a project (tenant-scoped)
 */
router.post("/", authenticate, requireTenant, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ error: "Project name is required" });
    }

    const project = await createProject(
      name,
      req.user.tenantId,
      req.user.userId
    );

    res.status(201).json(project);
  } catch (err) {
    console.error("Create project error:", err);
    res.status(500).json({ error: "Failed to create project" });
  }
});

/**
 * Get all projects for tenant
 */
router.get("/", authenticate, requireTenant, async (req, res) => {
  try {
    const projects = await getProjects(req.user.tenantId);
    res.json(projects);
  } catch (err) {
    console.error("Fetch projects error:", err);
    res.status(500).json({ error: "Failed to fetch projects" });
  }
});

export default router;