/**
 * Express application: JSON parsing, CORS, route mounting, error handling.
 *
 * Request flow for every feature:
 *   Route → Controller → Service → Repository → MySQL
 */
import express from "express";
import cors from "cors";
import { requireAuth } from "./middleware/auth.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";
import authRoutes from "./routes/auth.routes.js";
import memberRoutes from "./routes/member.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";
import settingsRoutes from "./routes/settings.routes.js";

const app = express();

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow local Vite (5173/5174) and same-origin tools with no Origin header.
      if (!origin || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)) {
        return callback(null, true);
      }
      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
<<<<<<< HEAD
  }),
=======
  })
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ success: true, message: "Muscle Mania Gym API is running" });
});

<<<<<<< HEAD
debugger;
=======
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
app.use("/api/auth", authRoutes);
app.use("/api/members", requireAuth, memberRoutes);
app.use("/api/payments", requireAuth, paymentRoutes);
app.use("/api/dashboard", requireAuth, dashboardRoutes);
app.use("/api/settings", requireAuth, settingsRoutes);

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

app.use(errorHandler);

export default app;
