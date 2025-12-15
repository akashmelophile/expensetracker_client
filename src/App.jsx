import React, { useState, useMemo, useEffect } from "react";
import "./app.css";
import ExpenseForm from "./components/ExpenseForm";
import Filters from "./components/Filters";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import Header from "./components/Header";
import Footer from "./components/Footer";
import backImg from "./assets/back.png"; // ✅ use .png (or .jpg if that's your file)

const App = () => {
  // ---------------- AUTH STATE ----------------
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState("login");
  const [authData, setAuthData] = useState({ name: "", email: "", password: "" });

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (authMode === "signup" && !authData.name) return alert("Name required");
    if (!authData.email || !authData.password) return alert("Email & password required");

    setUser({ name: authData.name || "User", email: authData.email });
    setAuthData({ name: "", email: "", password: "" });
  };

  const logout = () => setUser(null);

  // ---------------- EXPENSE TRACKER STATE ----------------
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem("expenses");
    return saved ? JSON.parse(saved) : [];
  });

  const [filters, setFilters] = useState({ query: "", category: "All", month: "All" });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const filteredExpenses = useMemo(() => {
    return expenses.filter((e) => {
      const matchesQuery =
        filters.query === "" || e.title.toLowerCase().includes(filters.query.toLowerCase());
      const matchesCategory = filters.category === "All" || e.category === filters.category;
      const matchesMonth =
        filters.month === "All" || new Date(e.date).getMonth() + 1 === Number(filters.month);
      return matchesQuery && matchesCategory && matchesMonth;
    });
  }, [expenses, filters]);

  const addExpense = (exp) =>
    setExpenses((prev) => [{ ...exp, id: crypto.randomUUID() }, ...prev]);
  const deleteExpense = (id) =>
    setExpenses((prev) => prev.filter((e) => e.id !== id));

  // ---------------- BUDGET STATE ----------------
  const [budget, setBudget] = useState(0);
  const totalSpent = useMemo(
    () => filteredExpenses.reduce((sum, e) => sum + e.amount, 0),
    [filteredExpenses]
  );
  const percentage = budget > 0 ? (totalSpent / budget) * 100 : 0;
  const overBudget = budget > 0 && totalSpent > budget;

  // ---------------- RENDER ----------------
  if (!user) {
    return (
      <div
        style={{
          minHeight: "100vh",
          backgroundImage: `url(${backImg})`,
          backgroundSize: "cover",
          backgroundPosition: "40% center", // ✅ fixed comma
          backgroundRepeat: "no-repeat",
          backgroundAttachment: "fixed",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header user={null} />
        <div
          className="container"
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <h1>{authMode === "login" ? "Login" : "Sign Up"}</h1>
          <form
            className="form"
            onSubmit={handleAuthSubmit}
            style={{
              background: "rgba(0,0,0,0.7)",
              borderRadius: "12px",
              padding: "20px",
              maxWidth: "460px",
              width: "100%",
            }}
          >
            {authMode === "signup" && (
              <div className="row">
                <label>Name</label>
                <input
                  type="text"
                  value={authData.name}
                  onChange={(e) => setAuthData({ ...authData, name: e.target.value })}
                />
              </div>
            )}
            <div className="row">
              <label>Email</label>
              <input
                type="email"
                value={authData.email}
                onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
              />
            </div>
            <div className="row">
              <label>Password</label>
              <input
                type="password"
                value={authData.password}
                onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
              />
            </div>
            <button className="primary" type="submit">
              {authMode === "login" ? "Login" : "Sign Up"}
            </button>
          </form>
          <p className="muted" style={{ marginTop: "12px", textAlign: "center" }}>
            {authMode === "login" ? (
              <>
                Don't have an account?{" "}
                <button className="primary" onClick={() => setAuthMode("signup")}>
                  Sign Up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button className="primary" onClick={() => setAuthMode("login")}>
                  Login
                </button>
              </>
            )}
          </p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Header user={user} onLogout={logout} />
      <div className="container">
        <div className="grid">
          <div className="panel">
            <ExpenseForm onAdd={addExpense} />
            <Filters filters={filters} onChange={setFilters} />
            <Summary expenses={filteredExpenses} />

            {/* Budget Tracker */}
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
          </div>

          <div className="panel">
            <ExpenseList expenses={filteredExpenses} onDelete={deleteExpense} />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default App;