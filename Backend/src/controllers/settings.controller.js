/**
 * Settings controller — gym name, contact info, and default monthly fee.
 */
import { asyncHandler } from "../utils/asyncHandler.js";
import { settingsService } from "../services/settings.service.js";

export const settingsController = {
  get: asyncHandler(async (_req, res) => {
    const data = await settingsService.get();
    res.json({ success: true, data });
  }),

  update: asyncHandler(async (req, res) => {
    const data = await settingsService.update(req.body);
    res.json({ success: true, data, message: "Settings saved" });
  }),
};
