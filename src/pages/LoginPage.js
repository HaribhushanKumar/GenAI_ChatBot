import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./LoginPage.css";

function LoginPage({ onLogin }) { // <-- receive onLogin from App.js
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Demo validation
    if (!email || !password) {
      alert("Please fill in both fields!");
      return;
    }

    console.log("Login Details:", { email, password });
    alert("Login successful! Redirecting to Home page...");

    // Call onLogin to update App.js state
    onLogin();

    // Clear form
    setEmail("");
    setPassword("");

    // Redirect to Home page
    navigate("/");
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-title">Login</div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <span className="form-icon">📧</span>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <span className="form-icon">🔒</span>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Sign In</button>
        </form>

        <div className="login-links">
          <Link to="/forgot-password">Forgot Password?</Link>
          <span> | </span>
          <Link to="/signup">Sign Up</Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
