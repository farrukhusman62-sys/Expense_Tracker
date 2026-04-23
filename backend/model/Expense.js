import mongoose from "mongoose";

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: String,
    amount: Number,
    category: String,
  },
  { timestamps: true }
);

export default mongoose.model("Expense", expenseSchema);