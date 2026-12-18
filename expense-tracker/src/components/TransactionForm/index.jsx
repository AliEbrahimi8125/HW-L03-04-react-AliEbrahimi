import { useState } from "react";
import { useExpense } from "../../context/ExpenseContext.jsx";
import CustomButton from "../CustomButton/index.jsx";

const TransactionForm = () => {
  const { state, dispatch } = useExpense();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    type: "expense",
    category: state.categories[0],
    date: new Date().toISOString().split("T")[0],
  });

  const [error, setError] = useState("");
  const [newCategory, setNewCategory] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddCategory = () => {
    const name = newCategory.trim();
    if (!name) return;
    if (state.categories.includes(name)) {
      setNewCategory("");
      return;
    }
    dispatch({ type: "ADD_CATEGORY", payload: name });
    setForm({ ...form, category: name });
    setNewCategory("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) return setError("Title is required");
    if (!form.amount || Number(form.amount) <= 0)
      return setError("Amount must be greater than 0");

    dispatch({
      type: "ADD_TRANSACTION",
      payload: {
        id: Date.now(),
        title: form.title.trim(),
        amount: Number(form.amount),
        type: form.type,
        category: form.category,
        date: form.date,
      },
    });

    setForm({
      ...form,
      title: "",
      amount: "",
      date: new Date().toISOString().split("T")[0],
    });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-slate-800 p-6 rounded-xl space-y-4">
      <h3 className="text-lg font-semibold">Add Transaction</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          name="title"
          placeholder="Title"
          value={form.title}
          onChange={handleChange}
          className="p-3 rounded bg-slate-700 outline-none"
        />

        <input
          name="amount"
          type="number"
          step="0.01"
          min="0"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="p-3 rounded bg-slate-700 outline-none"
        />

        <select
          name="type"
          value={form.type}
          onChange={handleChange}
          className="p-3 rounded bg-slate-700 outline-none"
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <div className="space-y-2">
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full p-3 rounded bg-slate-700 outline-none"
          >
            {state.categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="New category..."
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddCategory();
                }
              }}
              className="flex-1 p-2 rounded bg-slate-700 outline-none text-sm"
            />
            <button
              type="button"
              onClick={handleAddCategory}
              className="px-3 py-2 rounded bg-indigo-600 hover:bg-indigo-700 text-sm font-semibold transition"
            >
              Add
            </button>
          </div>
        </div>

        <input
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          className="p-3 rounded bg-slate-700 outline-none"
        />
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <CustomButton type="submit" className="w-full md:w-auto">
        Add Transaction
      </CustomButton>
    </form>
  );
};

export default TransactionForm;
