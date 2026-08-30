import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import leadRoutes from "./routes/lead.routes.js";
import customerRoutes from "./routes/customer.routes.js";
import opportunityRoutes from "./routes/opportunity.routes.js";
import activityRoutes from "./routes/activity.routes.js";
import dashboardRoutes from "./routes/dashboard.route.js";
import taskRoutes from "./routes/task.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "NexaCRM API is running",
  });
});
app.use("/api/auth", authRoutes)
app.use("/api/leads", leadRoutes);
app.use("/api/customers", customerRoutes);
app.use("/api/opportunities", opportunityRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/users", userRoutes);

export default app;