import { useState, useMemo } from "react";

export default function Budget({ expenses }) {
  const [budget, setBudget] = useState(0);

  // Calculate total spent
  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
  const overBudget = budget > 0 && totalSpent > budget;

  return (
    <div className="panel">
      <h2>Budget Tracker</h2>
      <div className="row">
        <label>Set Monthly Budget (₹)</label>
        <input
          type="number"
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          placeholder="Enter budget"
        />
      </div>
      <p>Total Spent: ₹ {totalSpent.toFixed(2)}</p>
      {budget > 0 && (
        <>
          <p>
            Progress: {percentage.toFixed(1)}% of ₹ {budget}
          </p>
          <div
            style={{
              background: "#1f2937",
              borderRadius: "8px",
              overflow: "hidden",
              height: "20px",
              marginTop: "8px",
            }}
          >
            <div
              style={{
                width: `${Math.min(percentage, 100)}%`,
                background: overBudget ? "#ef4444" : "#4f46e5",
                height: "100%",
              }}
            ></div>
          </div>
          {overBudget && <p className="danger">⚠️ You exceeded your budget!</p>}
        </>
      )}
    </div>
  );
}