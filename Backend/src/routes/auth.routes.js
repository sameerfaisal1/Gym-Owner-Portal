import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";

const router = Router();
router.post("/login", authController.login);
<<<<<<< HEAD
router.post("/forgot-password", authController.forgotPassword);
=======
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
router.get("/me", requireAuth, authController.me);
router.put("/profile", requireAuth, authController.updateProfile);
router.put("/password", requireAuth, authController.updatePassword);

export default router;
