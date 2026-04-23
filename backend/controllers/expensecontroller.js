import Expense from "../model/Expense.js";

// ➕ Add Expense
export const addExpense = async (req, res) => {
  try {
    const { title, amount, category } = req.body;

    const expense = await Expense.create({
      user: req.user,
      title,
      amount,
      category,
    });

    res.json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 📄 Get All Expenses
export const getExpenses = async (req, res) => {
  try {
    const { search, category } = req.query;

    let query = { user: req.user._id };

    // 🔍 SEARCH (title)
    if (search) {
      query.title = { $regex: search, $options: "i" };
    }

    // 🎯 CATEGORY FILTER
    if (category) {
      query.category = category;
    }

    const expenses = await Expense.find(query).sort({ createdAt: -1 });

    res.json(expenses);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
// ❌ Delete Expense
export const deleteExpense = async (req, res) => {
  try {
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, amount, category } = req.body;

    // find expense
    const expense = await Expense.findById(id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    // // 🔐 optional: check owner (important in real apps)
    // if (expense.user.toString() !== req.user._id.toString()) {
    //   return res.status(401).json({ message: "Not authorized" });
    // }

    // update fields
    expense.title = title || expense.title;
    expense.amount = amount || expense.amount;
    expense.category = category || expense.category;

    const updatedExpense = await expense.save();

    res.json(updatedExpense);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

