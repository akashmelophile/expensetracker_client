import { useState } from "react";
import LoginForm from "../components/LoginForm";
import SignUpForm from "../components/SignUpForm";

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState("login");

  return (
    <div className="container">
      {mode === "login" ? (
        <LoginForm onLogin={onAuthSuccess} />
      ) : (
        <SignUpForm onSignUp={onAuthSuccess} />
      )}
      <p className="muted">
        {mode === "login" ? (
          <>
            Don't have an account?{" "}
            <button className="primary" onClick={() => setMode("signup")}>
              Sign Up
            </button>
          </>
        ) : (
          <>
            Already have an account?{" "}
            <button className="primary" onClick={() => setMode("login")}>
              Login
            </button>
          </>
        )}
      </p>
    </div>
  );
}