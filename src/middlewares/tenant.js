export function requireTenant(req, res, next) {
  if (!req.user?.tenantId) {
    return res.status(400).json({ error: "Tenant context missing" });
  }
  next();
}