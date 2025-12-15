import { useMemo } from "react";

export default function Summary({ expenses }) {
  const total = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  const byCategory = useMemo(() => {
    const map = {};
    for (const e of expenses) {
      map[e.category] = (map[e.category] || 0) + e.amount;
    }
    return map;
  }, [expenses]);

  return (
    <div className="summary">
      <div className="total">Total: ₹ {total.toFixed(2)}</div>
      <div className="by-category">
        {Object.keys(byCategory).length === 0 ? (
          <p className="muted">No data to summarize.</p>
        ) : (
          Object.entries(byCategory).map(([cat, amt]) => (
            <div key={cat} className="chip">
              {cat}: ₹ {amt.toFixed(2)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}