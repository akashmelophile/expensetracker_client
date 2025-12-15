import { useState } from "react";

const categories = ["Food", "Transport", "Bills", "Shopping", "Health", "Fun", "Other"];

export default function ExpenseForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = Number(amount);
    if (!title.trim() || isNaN(num) || num <= 0) return;

    const expense = {
      title: title.trim(),
      amount: num,
      category,
      date: new Date(date).toISOString(),
    };

    onAdd(expense);

    // reset form
    setTitle("");
    setAmount("");
    setCategory(categories[0]);
    setDate(new Date().toISOString().slice(0, 10));
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <div className="row">
        <label>Title</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="row">
        <label>Amount</label>
        <input
          type="number"
          min="0"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div className="row">
        <label>Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>
      <div className="row">
        <label>Date</label>
        <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <button className="primary" type="submit">Add Expense</button>
    </form>
  );
}