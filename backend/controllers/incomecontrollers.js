import Income from "../model/Income.js";

// ➕ Add income
export const addIncome = async (req, res) => {
  try {
    const { title, amount } = req.body;

    const income = await Income.create({
      user: req.user._id,
      title,
      amount,
    });

    res.json(income);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// 📄 Get all income
export const getIncome = async (req, res) => {
  try {
    const incomes = await Income.find({ user: req.user._id });
    res.json(incomes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ❌ Delete
export const deleteIncome = async (req, res) => {
  try {
    await Income.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};