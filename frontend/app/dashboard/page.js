"use client";

import { useEffect, useState } from "react";
import LogoutButton from "../components/logout";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [user, setUser] = useState(null);

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const [incomeTitle, setIncomeTitle] = useState("");
  const [incomeAmount, setIncomeAmount] = useState("");

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  // ================= USER =================
  const fetchUser = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/me", {
        credentials: "include",
      });
      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= EXPENSES =================
  const fetchExpenses = async () => {
    try {
      let url = "http://localhost:5000/api/expenses";
      if (search) url += `?search=${search}`;

      const res = await fetch(url, {
        credentials: "include",
      });

      const data = await res.json();
      setExpenses(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  // ================= INCOME =================
  const fetchIncome = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/income", {
        credentials: "include",
      });

      const data = await res.json();
      setIncomes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchUser();
    fetchExpenses();
    fetchIncome();
  }, [search]);

  // ================= ADD INCOME =================
  const handleAddIncome = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:5000/api/income", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({
        title: incomeTitle,
        amount: incomeAmount,
      }),
    });

    setIncomeTitle("");
    setIncomeAmount("");
    fetchIncome();
  };

  // ================= ADD / UPDATE EXPENSE =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !amount || !category) return;

    if (editId) {
      await fetch(`http://localhost:5000/api/expenses/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, amount, category }),
      });
      setEditId(null);
    } else {
      await fetch("http://localhost:5000/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ title, amount, category }),
      });
    }

    setTitle("");
    setAmount("");
    setCategory("");
    fetchExpenses();
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    await fetch(`http://localhost:5000/api/expenses/${id}`, {
      method: "DELETE",
      credentials: "include",
    });

    fetchExpenses();
  };

  // ================= EDIT =================
  const handleEdit = (exp) => {
    setEditId(exp._id);
    setTitle(exp.title);
    setAmount(exp.amount);
    setCategory(exp.category);
  };

  // ================= CALCULATIONS =================
  const totalIncome = incomes.reduce((a, b) => a + Number(b.amount), 0);
  const totalExpense = expenses.reduce((a, b) => a + Number(b.amount), 0);
  const balance = totalIncome - totalExpense;

  // ================= CHART =================
  const categoryData = Object.values(
    expenses.reduce((acc, item) => {
      acc[item.category] = acc[item.category] || {
        name: item.category,
        value: 0,
      };
      acc[item.category].value += Number(item.amount);
      return acc;
    }, {})
  );

  const COLORS = ["#00C49F", "#0088FE", "#FFBB28", "#FF8042"];

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-950 text-white">

      {/* ================= SIDEBAR ================= */}
      <div className="w-full lg:w-64 bg-slate-900 p-4 lg:p-6 flex justify-between lg:flex-col">

        <div className="flex items-center lg:flex-col gap-3">

          <div className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500 flex items-center justify-center font-bold text-lg lg:text-2xl">
            {user?.name?.charAt(0).toUpperCase() || "U"}
          </div>

          <h2 className="text-sm lg:text-lg">
            {user?.name || "Loading..."}
          </h2>
        </div>

        <LogoutButton />
      </div>

      {/* ================= MAIN ================= */}
      <div className="flex-1 p-3 sm:p-4 lg:p-6">

        <h1 className="text-xl lg:text-3xl font-bold mb-5">
          📊 Dashboard
        </h1>

        {/* ================= CARDS ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">

          <div className="bg-white/10 p-3 rounded">
            Total Balance
            <h2 className="text-cyan-400 font-bold">Rs {balance}</h2>
          </div>

          <div className="bg-white/10 p-3 rounded">
            Total Income
            <h2 className="text-green-400 font-bold">Rs {totalIncome}</h2>
          </div>

          <div className="bg-white/10 p-3 rounded">
            Total Expense
            <h2 className="text-red-400 font-bold">Rs {totalExpense}</h2>
          </div>

        </div>

        {/* ================= SEARCH ================= */}
        <input
          placeholder="Search expenses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full p-2 rounded bg-white/10 mb-5"
        />

        {/* ================= CHARTS ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-8">

          <div className="bg-white/10 p-3 rounded">
            <h2>Monthly Spending</h2>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={categoryData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/10 p-3 rounded">
            <h2>Category Breakdown</h2>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" outerRadius={70}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* ================= TRANSACTIONS ================= */}
        <div className="bg-white/10 p-3 rounded">

          <h2 className="mb-3">📄 Transactions</h2>

          {expenses.map((exp) => (
            <div
              key={exp._id}
              className="flex flex-col sm:flex-row sm:justify-between gap-2 border-b border-white/10 py-3"
            >

              <div>
                <p>{exp.title}</p>
                <p className="text-gray-400 text-sm">{exp.category}</p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2 sm:items-center">

                <span>Rs {exp.amount}</span>

                {/* ✅ FIXED MOBILE BUTTONS */}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(exp)}
                    className="bg-yellow-500 px-2 py-1 text-sm rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDelete(exp._id)}
                    className="bg-red-500 px-2 py-1 text-sm rounded"
                  >
                    Delete
                  </button>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}