import logo from '../assets/A sleek black and re.png';

export default function Header({ user, onLogout }) {
  return (
    <header
      style={{
        background: "#000",
        color: "#ff0000",
        padding: "16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        {/* Logo */}
        <img
          src={logo}
          alt="Expense Tracker Logo"
          style={{ height: "40px" }}
        />
        <h2 style={{ margin: 0 }}>Expense Tracker</h2>
      </div>

      {user ? (
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <span>Welcome, {user.name || user.email}</span>
          <button className="danger" onClick={onLogout}>
            Logout
          </button>
        </div>
      ) : (
        <span className="muted">Please login</span>
      )}
    </header>
  );
}