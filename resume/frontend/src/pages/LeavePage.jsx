import React, { useEffect, useState } from "react";
import {
  getEmployees,
  applyLeave,
  getAllLeaves,
  approveLeave,
  rejectLeave,
} from "../hooks/useApi";
import "../styles/Leave.css";

export default function LeavePage({ setActivePage }) {
  const [employees, setEmployees] = useState([]);
  const [employeeId, setEmployeeId] = useState("");

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [reason, setReason] = useState("");

  const [pending, setPending] = useState([]);
  const [approved, setApproved] = useState([]);
  const [rejected, setRejected] = useState([]);

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadEmployees();
    loadAllLeaves();
  }, []);

  async function loadEmployees() {
    try {
      const list = await getEmployees();
      setEmployees(list || []);
    } catch (err) {
      console.error("Employee error:", err);
    }
  }

  async function loadAllLeaves() {
    try {
      setLoading(true);
      const list = await getAllLeaves();

      const normalized = (list || []).map((l) => ({
        ...l,
        status: (l.status || "pending").toLowerCase(),
      }));

      setPending(normalized.filter((l) => l.status === "pending"));
      setApproved(normalized.filter((l) => l.status === "approved"));
      setRejected(normalized.filter((l) => l.status === "rejected"));
    } catch (err) {
      console.error("Leaves error:", err);
    } finally {
      setLoading(false);
    }
  }

  const submit = async (e) => {
    e.preventDefault();
    if (!employeeId) return alert("Choose employee");
    if (!from) return alert("Choose start date");
    if (!to) return alert("Choose end date");

    try {
      setLoading(true);
      await applyLeave({ employeeId, from, to, reason });

      setFrom("");
      setTo("");
      setReason("");

      await loadAllLeaves();
    } catch (err) {
      alert("Failed to apply leave");
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (id) => {
    try {
      setLoading(true);
      await approveLeave(id);
      await loadAllLeaves();
    } finally {
      setLoading(false);
    }
  };

  const handleReject = async (id) => {
    try {
      setLoading(true);
      await rejectLeave(id);
      await loadAllLeaves();
    } finally {
      setLoading(false);
    }
  };

  const StatusTag = ({ status }) => {
    if (!status) return null;
    const s = status.toLowerCase();
    const map = {
      pending: "status-pending",
      approved: "status-approved",
      rejected: "status-rejected",
    };
    return (
      <span className={`status-tag ${map[s] || ""}`} style={{ marginLeft: 10 }}>
        {s.charAt(0).toUpperCase() + s.slice(1)}
      </span>
    );
  };

  return (
    <div className="leave-page">
      <div className="leave-topbar-left">
        <button className="leave-home-btn" onClick={() => setActivePage("dashboard")}>
          ⬅ Home
        </button>
      </div>

      <h1 className="title">Leave Management</h1>
      <p className="subtitle">Manage leave requests</p>

      {/* STATS */}
      <div className="stats-row">
        <div className="stat-card">
          <h2>{pending.length}</h2>
          <p>Pending Requests</p>
        </div>
        <div className="stat-card">
          <h2>{approved.length}</h2>
          <p>Approved</p>
        </div>
        <div className="stat-card">
          <h2>{rejected.length}</h2>
          <p>Rejected</p>
        </div>
      </div>

      {/* APPLY */}
      <div className="apply-box">
        <h3>Apply Leave</h3>
        <form onSubmit={submit} className="apply-form">
          <select value={employeeId} onChange={(e) => setEmployeeId(e.target.value)}>
            <option value="">Select Employee</option>
            {employees.map((emp) => (
              <option key={emp._id} value={emp._id}>
                {emp.fullName}
              </option>
            ))}
          </select>

          <input type="date" value={from} onChange={(e) => setFrom(e.target.value)} />
          <input type="date" value={to} onChange={(e) => setTo(e.target.value)} />
          <input type="text" placeholder="Reason" value={reason} onChange={(e) => setReason(e.target.value)} />

          <button className="apply-btn" disabled={loading}>
            {loading ? "Saving..." : "New Request"}
          </button>
        </form>
      </div>

      {/* PENDING */}
      <div className="leave-list">
        <h3>Pending Requests</h3>
        {pending.map((l) => (
          <div key={l._id} className="leave-item">
            <div>
              <h4>
                {l.employeeId?.fullName}
                <StatusTag status={l.status} />
              </h4>
              <p>{l.reason}</p>
              <p>
                {new Date(l.from).toLocaleDateString()} — {new Date(l.to).toLocaleDateString()}
              </p>
            </div>
            <div className="actions">
              <button className="approve-btn" onClick={() => handleApprove(l._id)}>Approve</button>
              <button className="reject-btn" onClick={() => handleReject(l._id)}>Reject</button>
            </div>
          </div>
        ))}
      </div>

      {/* APPROVED */}
      <div className="leave-list">
        <h3>Approved</h3>
        {approved.map((l) => (
          <div key={l._id} className="leave-item approved">
            <div>
              <h4>{l.employeeId?.fullName} <StatusTag status={l.status} /></h4>
              <p>{l.reason}</p>
              <p>
                {new Date(l.from).toLocaleDateString()} — {new Date(l.to).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* REJECTED */}
      <div className="leave-list">
        <h3>Rejected</h3>
        {rejected.map((l) => (
          <div key={l._id} className="leave-item rejected">
            <div>
              <h4>{l.employeeId?.fullName} <StatusTag status={l.status} /></h4>
              <p>{l.reason}</p>
              <p>
                {new Date(l.from).toLocaleDateString()} — {new Date(l.to).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
