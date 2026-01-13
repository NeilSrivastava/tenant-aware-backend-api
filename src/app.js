import express from "express";
import authRoutes from "./routes/auth.routes.js";
import projectRoutes from "./routes/project.routes.js";

const app = express();
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/api", projectRoutes);

export default app;