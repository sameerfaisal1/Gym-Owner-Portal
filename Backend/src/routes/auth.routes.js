import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/login", authController.login);
router.post("/forgot-password", authController.forgotPassword);
router.get("/me", requireAuth, authController.me);
router.put("/profile", requireAuth, authController.updateProfile);
router.put("/password", requireAuth, authController.updatePassword);

export default router;
