import React from "react";
import "../styles/Profile.css";

export default function ProfilePage({ setActivePage }) {

  // ✅ Load logged-in user from localStorage
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Admin User",
    email: "admin@company.com",
  };

  const initials = user.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <div className="profile-container">

      <button className="back-btn" onClick={() => setActivePage("dashboard")}>
        ← Back to Dashboard
      </button>

      <h1>Admin Profile</h1>

      <div className="profile-card">
        
        {/* LEFT SIDE */}
        <div className="profile-left">
          <div className="profile-circle">{initials}</div>

          <h2>{user.name}</h2>
          <p className="email">{user.email}</p>
        </div>

        {/* RIGHT SIDE */}
        <div className="profile-right">
          <h3>Account Details</h3>

          <p><strong>Role:</strong> System Administrator</p>
          <p><strong>Department:</strong> HR & Management</p>
          <p><strong>Joined:</strong> January 2024</p>
          <p><strong>Status:</strong> <span className="active">Active</span></p>
        </div>

      </div>
    </div>
  );
}
