/**
 * Member controller — CRUD endpoints for gym members.
 */
import { asyncHandler } from "../utils/asyncHandler.js";
import { memberService } from "../services/member.service.js";

export const memberController = {
  list: asyncHandler(async (req, res) => {
    const data = await memberService.list({
      search: req.query.search,
      status: req.query.status,
      membershipType: req.query.membershipType,
      feeStatus: req.query.feeStatus,
      month: req.query.month,
    });
    res.json({ success: true, data });
  }),

  get: asyncHandler(async (req, res) => {
    const data = await memberService.getById(req.params.id);
    res.json({ success: true, data });
  }),

  create: asyncHandler(async (req, res) => {
    const data = await memberService.create(req.body);
    res.status(201).json({ success: true, data, message: "Member added" });
  }),

  update: asyncHandler(async (req, res) => {
    const data = await memberService.update(req.params.id, req.body);
    res.json({ success: true, data, message: "Member updated" });
  }),

  remove: asyncHandler(async (req, res) => {
    const data = await memberService.remove(req.params.id);
    res.json({ success: true, data });
  }),
};
