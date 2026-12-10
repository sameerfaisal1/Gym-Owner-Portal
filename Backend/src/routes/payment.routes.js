import { Router } from "express";
import { paymentController } from "../controllers/payment.controller.js";

const router = Router();

router.get("/", paymentController.list);
router.get("/status", paymentController.monthStatus);
router.get("/:id", paymentController.get);
router.post("/", paymentController.create);
router.put("/:id", paymentController.update);
router.delete("/:id", paymentController.remove);

export default router;
