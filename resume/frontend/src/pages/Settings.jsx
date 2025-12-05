import React, { useState, useEffect } from "react";
import "../styles/Settings.css";
import { ArrowLeft, Save } from "lucide-react";

export default function SettingsPage({ setActivePage }) {

  // Load saved settings OR default values
  const [form, setForm] = useState(() => {
    const saved = localStorage.getItem("appSettings");
    return saved
      ? JSON.parse(saved)
      : {
          companyName: "SmartHR Inc.",
          email: "info@smarthr.com",
          phone: "+1 234 567 8900",
          address: "123 Business St, San Francisco, CA 94111",
          timezone: "Pacific Time (PT)",
          dateFormat: "MM/DD/YYYY",
          currency: "USD ($)",
        };
  });

  // Handle field change
  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // Save button — REAL save
  const saveChanges = () => {
    localStorage.setItem("appSettings", JSON.stringify(form));
    alert("Settings updated successfully!");
  };

  return (
    <div className="settings-wrapper">

      {/* BACK TO HOME */}
      <div className="settings-topbar">
        <button className="back-btn" onClick={() => setActivePage("dashboard")}>
          <ArrowLeft size={18} /> Home
        </button>
      </div>

      <div className="settings-page">

        {/* COMPANY INFO */}
        <h2>Company Information</h2>

        <label>Company Name</label>
        <input
          type="text"
          value={form.companyName}
          onChange={(e) => handleChange("companyName", e.target.value)}
        />

        <div className="two-grid">
          <div>
            <label>Email</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
            />
          </div>

          <div>
            <label>Phone</label>
            <input
              type="text"
              value={form.phone}
              onChange={(e) => handleChange("phone", e.target.value)}
            />
          </div>
        </div>

        <label>Address</label>
        <textarea
          rows={3}
          value={form.address}
          onChange={(e) => handleChange("address", e.target.value)}
        ></textarea>

        <hr className="divider" />

        {/* SYSTEM PREFERENCES */}
        <h2>System Preferences</h2>

        <div className="pref-row">
          <div>
            <label>Time Zone</label>
            <p className="subtext">Set your organization’s time zone</p>
          </div>

          <select
            value={form.timezone}
            onChange={(e) => handleChange("timezone", e.target.value)}
          >
            <option>Pacific Time (PT)</option>
            <option>Eastern Time (ET)</option>
            <option>India Standard Time (IST)</option>
          </select>
        </div>

        <div className="pref-row">
          <div>
            <label>Date Format</label>
            <p className="subtext">Choose date display format</p>
          </div>

          <select
            value={form.dateFormat}
            onChange={(e) => handleChange("dateFormat", e.target.value)}
          >
            <option>MM/DD/YYYY</option>
            <option>DD/MM/YYYY</option>
          </select>
        </div>

        <div className="pref-row">
          <div>
            <label>Currency</label>
            <p className="subtext">Default currency for payroll</p>
          </div>

          <select
            value={form.currency}
            onChange={(e) => handleChange("currency", e.target.value)}
          >
            <option>USD ($)</option>
            <option>INR (₹)</option>
            <option>EUR (€)</option>
          </select>
        </div>

        <button className="save-btn" onClick={saveChanges}>
          <Save size={18} /> Save Changes
        </button>

      </div>
    </div>
  );
}
