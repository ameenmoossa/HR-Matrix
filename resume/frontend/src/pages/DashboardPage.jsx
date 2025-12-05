import React, { useState, useEffect, useRef } from "react";
import "../styles/Dashboard.css";
import { User, Clock, TrendingUp, FileText } from "lucide-react";

export default function DashboardPage({ setActivePage, onLogout }) {

  // ⭐ READ TOTAL RESUMES FROM LOCAL STORAGE
  const resumeCount =
    JSON.parse(localStorage.getItem("resumeCandidates"))?.length || 0;

  // LIVE STATS STATE
  const [stats, setStats] = useState({
    totalEmployees: 0,
    pendingLeaves: 0,
    attendancePercentage: 0,
    presentToday: 0,
    totalMatches: 0,
  });

  // FETCH LIVE DASHBOARD DATA
  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.log("Dashboard Stats Error:", err));
  }, []);

  // 🔵 LIVE CLOCK
  const [time, setTime] = useState("");

  // 🔵 ADMIN DROPDOWN STATE
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(
        new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // 🔵 CLOSE MENU WHEN CLICK OUTSIDE
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="dashboard-container">

      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <img src="R.png" className="logo" alt="logo" />
        </div>

        <ul className="menu">
          <li className="active" onClick={() => setActivePage("dashboard")}>Dashboard</li>
          <li onClick={() => setActivePage("resume")}>Resume Management</li>
          <li onClick={() => setActivePage("employees")}>Employees</li>
          <li onClick={() => setActivePage("attendance")}>Attendance</li>
          <li onClick={() => setActivePage("payroll")}>Payroll</li>
          <li onClick={() => setActivePage("leave")}>Leave Mangement</li>
          <li onClick={() => setActivePage("settings")}>Settings</li>
          {/* ⭐ LOGOUT NOW CALLS onLogout */}
          <li className="logout-red" onClick={onLogout}>Logout</li>
        </ul>

        <div className="sidebar-footer">
          <p>HR Admin</p>
          <span>admin@company.com</span>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main">

        {/* TOPBAR */}
        <div className="topbar">

          {/* 🔵 LIVE CLOCK */}
          <div className="live-clock">{time}</div>

          <input
            type="text"
            placeholder="Search employees, resumes, or documents..."
          />

          {/* PROFILE BUTTON + DROPDOWN */}
          <div
            className="profile"
            onClick={() => setOpenMenu(!openMenu)}
            ref={menuRef}
            style={{ position: "relative", cursor: "pointer" }}
          >
            <span className="notif"></span>
            <div className="profile-circle">A</div>
            <p>Admin User</p>

            {openMenu && (
              <div className="admin-dropdown">
                <p onClick={() => setActivePage("profile")}>Profile</p>
                <p onClick={() => setActivePage("settings")}>Settings</p>
                {/* ⭐ DROPDOWN LOGOUT ALSO CALLS onLogout */}
                <p onClick={onLogout} className="logout-option">Logout</p>
              </div>
            )}
          </div>
        </div>

        {/* PAGE TITLE */}
        <h1 className="title">Dashboard</h1>
        <p className="subtitle">Welcome back! Here's what's happening today.</p>

        {/* DASHBOARD CARDS */}
        <div className="cards">
          <div className="card">
            <User size={26} className="icon blue" />
            <h2>{stats.totalEmployees}</h2>
            <p>Total Employees</p>
            <span>Company-wide</span>
          </div>

          <div className="card">
            <Clock size={26} className="icon orange" />
            <h2>{stats.pendingLeaves}</h2>
            <p>Pending Leaves</p>
            <span>{stats.pendingLeaves} require action</span>
          </div>

          <div className="card">
            <TrendingUp size={26} className="icon green" />
            <h2>{stats.attendancePercentage}%</h2>
            <p>Attendance Today</p>
            <span>{stats.presentToday}/{stats.totalEmployees} present</span>
          </div>

          <div className="card">
            <FileText size={26} className="icon purple" />
            <h2>{resumeCount}</h2>
            <p>AI Resume Matches</p>
            <span>{resumeCount} total resumes</span>
          </div>
        </div>

        {/* MAIN GRID */}
        <div className="grid">

          {/* Recent Activities */}
          <div className="recent">
            <div className="recent-header">
              <h2>Recent Activities</h2>
            </div>

            <ul className="activity-list">
              <li className="activity-item">
                <div className="avatar">👤</div>
                <div className="activity-text">
                  <p className="activity-title"><strong>Ameen moossa</strong> submitted leave request</p>
                  <span className="activity-time">5 min ago</span>
                </div>
              </li>

              <li className="activity-item">
                <div className="avatar">👤</div>
                <div className="activity-text">
                  <p className="activity-title"><strong>Mridul K Madhdu</strong> clocked in</p>
                  <span className="activity-time">12 min ago</span>
                </div>
              </li>

              <li className="activity-item">
                <div className="avatar">👤</div>
                <div className="activity-text">
                  <p className="activity-title"><strong>Rashid R</strong> updated profile</p>
                  <span className="activity-time">1 hour ago</span>
                </div>
              </li>

              <li className="activity-item">
                <div className="avatar">📄</div>
                <div className="activity-text">
                  <p className="activity-title">
                    AI Resume Picker found <strong>{resumeCount} new resumes</strong>
                  </p>
                  <span className="activity-time">2 hours ago</span>
                </div>
              </li>

              <li className="activity-item">
                <div className="avatar">👤</div>
                <div className="activity-text">
                  <p className="activity-title"><strong>Pramod</strong> submitted leave request</p>
                  <span className="activity-time">3 hours ago</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Quick Actions */}
          <div className="quick">
            <h2>Quick Actions</h2>

            <button
              className="primary quick-btn"
              onClick={() => setActivePage("employees")}
            >
              Add New Employee
            </button>

            <button
              className="secondary quick-btn"
              onClick={() => setActivePage("resume")}
            >
              Review Resumes
            </button>

            <button
              className="secondary quick-btn"
              onClick={() => setActivePage("payroll")}
            >
              Process Payroll
            </button>
          </div>
        </div>

        {/* EXTRA GRID */}
        <div className="extra-grid">

          {/* UPCOMING LEAVES */}
          <div className="upcoming-leaves-card">
            <div className="section-header">
              <h2>Upcoming Leaves</h2>

              <button className="link" onClick={() => setActivePage("leave")}>
                View All
              </button>
            </div>

            <div className="leave-item">
              <div>
                <p className="name">Pramod</p>
                <p className="dept">Full stack Developer</p>
                <p className="date">Nov 28 - Nov 30</p>
              </div>
              <span className="status approved">Approved</span>
            </div>

            <div className="leave-item">
              <div>
                <p className="name">Rashid R</p>
                <p className="dept">.Net Developer</p>
                <p className="date">Dec 1 - Dec 3</p>
              </div>
              <span className="status pending">Pending</span>
            </div>

            <div className="leave-item">
              <div>
                <p className="name">Ameen Moossa</p>
                <p className="dept">Python Full Stack Developer</p>
                <p className="date">Dec 5 - Dec 8</p>
              </div>
              <span className="status pending">Pending</span>
            </div>
          </div>

          {/* PAYROLL OVERVIEW */}
          <div className="payroll-overview-card">
            <div className="section-header">
              <h2>Payroll Overview</h2>

              <button className="link" onClick={() => setActivePage("payroll")}>
                Details
              </button>
            </div>

            <div className="payroll-box light-blue">
              <div>
                <p className="label">Current Month Payroll</p>
                <h3>₹458,900</h3>
              </div>
              <span className="money">₹</span>
            </div>

            <div className="payroll-box">
              <p className="label">Processing Status</p>
              <p>85% Complete</p>

              <div className="progress-bar">
                <div className="progress"></div>
              </div>
            </div>

            <div className="payroll-box warning-box">
              <p className="warning-title">⚠ 3 pending approvals</p>
              <p className="warning-sub">Review salary adjustments</p>
            </div>
          </div>

        </div>

      </main>
    </div>
  );
}

