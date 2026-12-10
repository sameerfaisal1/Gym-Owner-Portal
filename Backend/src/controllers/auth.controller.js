/**
 * Auth controller — thin HTTP layer. All logic lives in authService.
 */
import { asyncHandler } from "../utils/asyncHandler.js";
import { authService } from "../services/auth.service.js";
//NEW
export const authController = {
  login: asyncHandler(async (req, res) => {
    const data = await authService.login(req.body.email, req.body.password);
    res.json({ success: true, data });
  }),

<<<<<<< HEAD
  forgotPassword: asyncHandler(async (req, res) => {
    const data = await authService.forgotPassword(
      req.body.email,
      req.body.password,
    );
    res.json({ success: true, data });
  }),

=======
>>>>>>> 0155f8f6ce3e609aca92fa7c671ffea44e2e3576
  me: asyncHandler(async (req, res) => {
    const data = await authService.me(req.user.id);
    res.json({ success: true, data });
  }),

  updateProfile: asyncHandler(async (req, res) => {
    const data = await authService.updateProfile(req.user.id, req.body);
    res.json({ success: true, data, message: "Profile updated" });
  }),

  updatePassword: asyncHandler(async (req, res) => {
    const data = await authService.updatePassword(req.user.id, req.body);
    res.json({ success: true, data });
  }),
};
