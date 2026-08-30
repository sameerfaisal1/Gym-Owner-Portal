import { Router } from "express";
import { memberController } from "../controllers/member.controller.js";

const router = Router();

router.get("/", memberController.list);
router.get("/:id", memberController.get);
router.post("/", memberController.create);
router.put("/:id", memberController.update);
router.delete("/:id", memberController.remove);

export default router;
