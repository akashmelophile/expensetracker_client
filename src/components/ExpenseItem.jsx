export default function ExpenseItem({ expense, onDelete }) {
  const date = new Date(expense.date);
  const formatted = `${String(date.getDate()).padStart(2, "0")}-${String(
    date.getMonth() + 1
  ).padStart(2, "0")}-${date.getFullYear()}`;

  return (
    <li className="item">
      <div className="item-main">
        <div className="title">{expense.title}</div>
        <div className="meta">
          <span className="category">{expense.category}</span>
          <span className="date">{formatted}</span>
        </div>
      </div>
      <div className="amount">₹ {expense.amount.toFixed(2)}</div>
      <button className="danger" onClick={onDelete}>
        Delete
      </button>
    </li>
  );
}