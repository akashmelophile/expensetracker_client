export default function Footer() {
  return (
    <footer
      style={{
        background: "#111827",
        color: "#94a3b8",
        padding: "12px",
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <p>© {new Date().getFullYear()} Expense Tracker. Built with React + Vite.</p>
    </footer>
  );
}