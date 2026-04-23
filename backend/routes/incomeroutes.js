import express from "express";
import { addIncome, getIncome, deleteIncome } from "../controllers/incomecontrollers.js";
import { authmiddleware } from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/", authmiddleware, addIncome);
router.get("/", authmiddleware, getIncome);
router.delete("/:id", authmiddleware, deleteIncome);

export default router;