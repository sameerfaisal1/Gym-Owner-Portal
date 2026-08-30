/**
 * Payment controller — monthly fee records and paid/unpaid lists.
 */
import { asyncHandler } from "../utils/asyncHandler.js";
import { paymentService } from "../services/payment.service.js";

export const paymentController = {
  list: asyncHandler(async (req, res) => {
    const data = await paymentService.list({
      month: req.query.month,
      status: req.query.status,
      memberId: req.query.memberId,
    });
    res.json({ success: true, data });
  }),

  monthStatus: asyncHandler(async (req, res) => {
    const data = await paymentService.monthStatus(req.query.month);
    res.json({ success: true, data });
  }),

  get: asyncHandler(async (req, res) => {
    const data = await paymentService.getById(req.params.id);
    res.json({ success: true, data });
  }),

  create: asyncHandler(async (req, res) => {
    const data = await paymentService.create(req.body);
    res.status(201).json({ success: true, data, message: "Payment recorded" });
  }),

  update: asyncHandler(async (req, res) => {
    const data = await paymentService.update(req.params.id, req.body);
    res.json({ success: true, data, message: "Payment updated" });
  }),

  remove: asyncHandler(async (req, res) => {
    const data = await paymentService.remove(req.params.id);
    res.json({ success: true, data });
  }),
};
