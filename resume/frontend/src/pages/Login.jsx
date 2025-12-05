import React, { useState } from "react";
import "../styles/login.css"; // <- make sure this file exists at src/styles/login.css

/**
 * Login.jsx — Full Login + Register + Forgot Password
 * With HR access messages + small centered buttons
 */

export default function Login({ onLogin }) {
  // Temporary user store
  const [users, setUsers] = useState({
    "ameenmoossa@gmail.com": { name: "Ameen", password: "Ameen@123" },
    "riya@gmail.com": { name: "Riya", password: "HRriya@3" },
  });

  // Login fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Modes: login | register | forgot
  const [mode, setMode] = useState("login");

  // Register fields
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPass, setRegPass] = useState("");
  const [regConfirm, setRegConfirm] = useState("");

  // Forgot fields
  const [fpEmail, setFpEmail] = useState("");
  const [fpOld, setFpOld] = useState("");
  const [fpNew, setFpNew] = useState("");
  const [fpConfirm, setFpConfirm] = useState("");

  // Flash messages
  const [msg, setMsg] = useState(null);

  function MsgBox() {
    if (!msg) return null;
    return (
      <div
        className={
          "msgbox " +
          (msg.type === "error" ? "msg-error" : "msg-success")
        }
      >
        {msg.text}
      </div>
    );
  }

  // ---------------- LOGIN HANDLER ----------------
  const handleLogin = (e) => {
    e.preventDefault();
    setMsg(null);

    const key = email.trim().toLowerCase();

    if (!key || !password) {
      setMsg({ type: "error", text: "Please enter your login details." });
      return;
    }
    if (!users[key]) {
      setMsg({ type: "error", text: "No account found." });
      return;
    }
    if (users[key].password !== password) {
      setMsg({ type: "error", text: "Incorrect password." });
      return;
    }

    // ✅ SAVE LOGGED-IN USER
    localStorage.setItem("user", JSON.stringify({
      name: users[key].name,
      email: key
    }));

    // Continue login
    if (typeof onLogin === "function") onLogin({ email: key, name: users[key].name });
  };

  // ---------------- REGISTER HANDLER ----------------
  const handleRegister = (e) => {
    e.preventDefault();
    setMsg(null);

    if (!regName.trim() || !regEmail.trim() || !regPass.trim()) {
      setMsg({ type: "error", text: "Please fill all fields." });
      return;
    }
    if (!regEmail.includes("@")) {
      setMsg({ type: "error", text: "Enter a valid email address." });
      return;
    }
    if (regPass.length < 6) {
      setMsg({ type: "error", text: "Password must be at least 6 characters." });
      return;
    }
    if (regPass !== regConfirm) {
      setMsg({ type: "error", text: "Passwords do not match." });
      return;
    }

    const key = regEmail.trim().toLowerCase();

    if (users[key]) {
      setMsg({ type: "error", text: "This email is already registered." });
      return;
    }

    setUsers((prev) => ({
      ...prev,
      [key]: { name: regName, password: regPass },
    }));

    setMsg({ type: "success", text: "Account created successfully! Please login." });
    setMode("login");
  };

  // ---------------- FORGOT HANDLER ----------------
  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setMsg(null);

    const key = fpEmail.trim().toLowerCase();

    if (!users[key]) {
      setMsg({ type: "error", text: "Email not found." });
      return;
    }
    if (users[key].password !== fpOld) {
      setMsg({ type: "error", text: "Old password is incorrect." });
      return;
    }
    if (fpNew.length < 6) {
      setMsg({ type: "error", text: "New password must be 6+ characters." });
      return;
    }
    if (fpNew !== fpConfirm) {
      setMsg({ type: "error", text: "Passwords do not match." });
      return;
    }

    setUsers((prev) => ({
      ...prev,
      [key]: { ...prev[key], password: fpNew },
    }));

    setMsg({ type: "success", text: "Password updated! Please login." });
    setMode("login");
  };

  // ---------------- LOGO ----------------
  const Logo = () => (
    <div className="logo-box">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
        <rect x="4" y="3" width="16" height="18" rx="2" fill="white" opacity="0.12" />
        <path d="M7 7h2v2H7zM11 7h2v2h-2zM15 7h2v2h-2zM7 11h10v2H7zM7 15h6v2H7z" fill="white" />
      </svg>
    </div>
  );

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-top">
          <Logo />
          <h2 className="login-title">HRMatrix</h2>
          <p className="login-sub">Sign in to your account</p>
        </div>

        <MsgBox />

        {/* ---------------- LOGIN MODE ---------------- */}
        {mode === "login" && (
          <form onSubmit={handleLogin} className="login-form">

            <label className="label">Email Address</label>
            <div className="input-row">
              <span className="input-icon">✉</span>
              <input
                className="input"
                type="email"
                value={email}
                placeholder="your.email@company.com"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <label className="label">Password</label>
            <div className="input-row">
              <span className="input-icon">🔒</span>
              <input
                className="input"
                type="password"
                value={password}
                placeholder="Enter password"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <p className="hr-note">Only HR/Admin can create new accounts.</p>

            <div className="links-row">
              <button type="button" onClick={() => setMode("forgot")} className="link-btn">Forgot password?</button>
              <button type="button" onClick={() => setMode("register")} className="link-btn">Create Account</button>
            </div>

            <div className="center-row">
              <button type="submit" className="primary-btn">Sign In</button>
            </div>
          </form>
        )}

        {/* ---------------- REGISTER MODE ---------------- */}
        {mode === "register" && (
          <form onSubmit={handleRegister} className="login-form">
            <h3 className="form-heading">Create Account</h3>
            <p className="hr-note">Request Access from HR to create a new account.</p>

            <label className="label">Full Name</label>
            <input className="input" value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="Enter full name" />

            <label className="label">Email</label>
            <input className="input" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="your@email.com" />

            <label className="label">Password</label>
            <input className="input" type="password" value={regPass} onChange={(e) => setRegPass(e.target.value)} placeholder="Enter password" />

            <label className="label">Confirm Password</label>
            <input className="input" type="password" value={regConfirm} onChange={(e) => setRegConfirm(e.target.value)} placeholder="Re-enter password" />

            <div className="center-row">
              <button type="submit" className="success-btn">Create Account</button>
            </div>

            <div className="center-row">
              <button type="button" onClick={() => setMode("login")} className="secondary-btn">Back to Login</button>
            </div>
          </form>
        )}

        {/* ---------------- FORGOT PASSWORD MODE ---------------- */}
        {mode === "forgot" && (
          <form onSubmit={handleForgotSubmit} className="login-form">
            <h3 className="form-heading">Reset Password</h3>

            <label className="label">Email</label>
            <input className="input" value={fpEmail} onChange={(e) => setFpEmail(e.target.value)} />

            <label className="label">Old Password</label>
            <input className="input" type="password" value={fpOld} onChange={(e) => setFpOld(e.target.value)} />

            <label className="label">New Password</label>
            <input className="input" type="password" value={fpNew} onChange={(e) => setFpNew(e.target.value)} />

            <label className="label">Confirm New Password</label>
            <input className="input" type="password" value={fpConfirm} onChange={(e) => setFpConfirm(e.target.value)} />

            <div className="center-row">
              <button type="submit" className="success-btn">Update Password</button>
            </div>

            <div className="center-row">
              <button type="button" onClick={() => setMode("login")} className="secondary-btn">Back to Login</button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

















































































