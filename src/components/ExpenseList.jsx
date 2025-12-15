import ExpenseItem from "./ExpenseItem";

export default function ExpenseList({ expenses, onDelete }) {
  if (expenses.length === 0) {
    return <p className="muted">No expenses found.</p>;
  }

  return (
    <ul className="list">
      {expenses.map((e) => (
        <ExpenseItem
          key={e.id}
          expense={e}
          onDelete={() => onDelete(e.id)}
        />
      ))}
    </ul>
  );
}