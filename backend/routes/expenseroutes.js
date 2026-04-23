import express from "express";
import { addExpense, getExpenses,updateExpense, deleteExpense } from "../controllers/expensecontroller.js";
import { authmiddleware } from "../middleware/authmiddleware.js";

const router = express.Router();

router.post("/", authmiddleware, addExpense);
router.get("/", authmiddleware, getExpenses);
router.put("/:id", authmiddleware, updateExpense);
router.delete("/:id", authmiddleware, deleteExpense);


export default router;