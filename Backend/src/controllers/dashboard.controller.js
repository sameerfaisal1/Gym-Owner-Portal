/**
 * Dashboard controller — single overview payload for the home screen.
 */
import { asyncHandler } from "../utils/asyncHandler.js";
import { dashboardService } from "../services/dashboard.service.js";

export const dashboardController = {
  overview: asyncHandler(async (req, res) => {
    const data = await dashboardService.getOverview(req.query.month);
    res.json({ success: true, data });
  }),
};
