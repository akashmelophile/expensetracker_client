// src/pages/ExpenseTracker.jsx
import { useState, useMemo, useEffect } from "react";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import Filters from "../components/Filters";
import Summary from "../components/Summary";

export default function ExpenseTracker() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const saved = localStorage.getItem("expenses");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [filters, setFilters] = useState({
    query: "",
    category: "All",
    month: "All",
  });

  // Save to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      const matchesQuery =
        filters.query.trim() === "" ||
        e.title.toLowerCase().includes(filters.query.toLowerCase());
      const matchesCategory =
        filters.category === "All" || e.category === filters.category;
      const matchesMonth =
        filters.month === "All" ||
        new Date(e.date).getMonth() + 1 === Number(filters.month);
      return matchesQuery && matchesCategory && matchesMonth;
    });
  }, [expenses, filters]);

  const addExpense = (exp) => {
    setExpenses((prev) => [{ ...exp, id: crypto.randomUUID() }, ...prev]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <div className="grid">
        <div className="panel">
          <ExpenseForm onAdd={addExpense} />
          <Filters filters={filters} onChange={setFilters} />
          <Summary expenses={filteredExpenses} />
        </div>
        <div className="panel">
          <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
        </div>
      </div>
    </div>
  );
}