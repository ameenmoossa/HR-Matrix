import React, { useEffect, useState } from "react";
import { Eye, Download, CalendarDays, FileDown, Rocket, X } from "lucide-react";
import "../styles/Payroll.css";

/* ---------------- API METHODS ---------------- */
import {
  getPayroll,
  updatePayrollStatus,
  generatePayroll
} from "../hooks/useApi";

export default function PayrollPage({ setActivePage }) {
  const [selectedMonth, setSelectedMonth] = useState("2025-10");
  const [slips, setSlips] = useState([]);

  /* ⭐ ADDED: For viewing slip */
  const [selectedSlip, setSelectedSlip] = useState(null);

  /* ---------------- LOAD PAYROLL ---------------- */
  const loadSlips = async () => {
    const year = Number(selectedMonth.split("-")[0]);
    const month = Number(selectedMonth.split("-")[1]);

    const all = await getPayroll(month, year);
    setSlips(all);
  };

  useEffect(() => {
    loadSlips();
  }, [selectedMonth]);

  /* ---------------- PROCESS PAYROLL ---------------- */
  const processPayroll = async () => {
    const year = Number(selectedMonth.split("-")[0]);
    const month = Number(selectedMonth.split("-")[1]);

    await generatePayroll({ year, month });
    loadSlips();
  };

  /* ⭐ VIEW HANDLER */
  const handleView = (slip) => {
    setSelectedSlip(slip);
  };

  /* ⭐ DOWNLOAD HANDLER */
  const handleDownload = (slip) => {
    const pdfWindow = window.open("", "_blank");

    pdfWindow.document.write(`
      <html>
        <head>
          <title>Salary Slip</title>
          <style>
            body { font-family: Arial; padding: 20px; }
            h2 { margin-bottom: 10px; }
            .row { margin-bottom: 8px; }
            hr { margin: 20px 0; }
          </style>
        </head>
        <body>
          <h2>Salary Slip</h2>

          <div class="row"><strong>Employee:</strong> ${slip.employee.fullName}</div>
          <div class="row"><strong>Role:</strong> ${slip.employee.role}</div>
          <div class="row"><strong>Department:</strong> ${slip.employee.department}</div>

          <hr/>

          <div class="row"><strong>Basic Salary:</strong> ₹${slip.basePay.toLocaleString()}</div>
          <div class="row"><strong>Allowances:</strong> ₹${(slip.allowances || 0).toLocaleString()}</div>
          <div class="row"><strong>Deductions:</strong> -₹${slip.deductions.toLocaleString()}</div>

          <h3>Net Salary: ₹${(
            slip.basePay +
            (slip.allowances || 0) -
            slip.deductions
          ).toLocaleString()}</h3>
        </body>
      </html>
    `);

    pdfWindow.print();
    pdfWindow.close();
  };

  return (
    <div className="payroll-wrapper">
      
      {/* HOME BUTTON */}
      <div className="payroll-topbar-left">
        <button
          className="payroll-home-btn"
          onClick={() => setActivePage("dashboard")}
        >
          ⬅ Home
        </button>
      </div>

      {/* TOP HEADER */}
      <div className="top-header">
        <div>
          <h1>Payroll Management</h1>
          <p>Manage salaries and generate salary slips</p>
        </div>

        <div className="top-buttons">
          <button className="export-btn">
            <FileDown size={18} /> Export Report
          </button>

          <button className="process-btn" onClick={processPayroll}>
            <Rocket size={18} /> Process Payroll
          </button>
        </div>
      </div>

      {/* MONTH PICKER */}
      <div className="month-picker">
        <CalendarDays size={20} />
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>

      {/* SUMMARY CARDS */}
      <div className="summary-row">
        <div className="summary-card icon-blue">
          <span className="icon">₹</span>
          <p className="big">₹458,900</p>
          <p className="label">Total Payroll</p>
        </div>

        <div className="summary-card">
          <p className="big">248</p>
          <p className="label">Employees</p>
        </div>

        <div className="summary-card">
          <p className="big">₹1850</p>
          <p className="label">Avg. Salary</p>
        </div>

        <div className="summary-card">
          <p className="big">₹45,890</p>
          <p className="label">Deductions</p>
        </div>

        <div className="summary-card">
          <p className="big">₹12,500</p>
          <p className="label">Bonuses</p>
        </div>
      </div>

      {/* SALARY TABLE */}
      <div className="table-box">
        <h2>Salary Details</h2>

        <table className="payroll-table">
          <thead>
            <tr>
              <th>Employee</th>
              <th>Role</th>
              <th>Basic Salary</th>
              <th>Allowances</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {slips.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-records">No records found for this month</td>
              </tr>
            ) : (
              slips.map((slip) => {
                const initials = slip.employee.fullName
                  .split(" ")
                  .map((n) => n[0])
                  .join("");

                const net =
                  slip.basePay +
                  (slip.allowances || 0) +
                  (slip.bonus || 0) -
                  slip.deductions;

                return (
                  <tr key={slip._id}>
                    <td>
                      <div className="employee-box">
                        <div className="employee-avatar">{initials}</div>
                        <div className="employee-info">
                          <p className="emp-name">{slip.employee.fullName}</p>
                          <p className="emp-dept">{slip.employee.department}</p>
                        </div>
                      </div>
                    </td>

                    <td>{slip.employee.role}</td>
                    <td>₹{slip.basePay.toLocaleString()}</td>
                    <td>₹{(slip.allowances || 0).toLocaleString()}</td>
                    <td className="deduction">-₹{slip.deductions.toLocaleString()}</td>
                    <td>₹{net.toLocaleString()}</td>

                    <td>
                      <span
                        className={
                          slip.status === "Processed"
                            ? "status processed"
                            : "status pending"
                        }
                      >
                        {slip.status}
                      </span>
                    </td>

                    <td className="actions">
                      <Eye
                        size={18}
                        className="action-icon"
                        onClick={() => handleView(slip)}
                      />

                      <Download
                        size={18}
                        className="action-icon"
                        onClick={() => handleDownload(slip)}
                      />
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* ⭐ MODAL (VIEW SLIP) */}
      {selectedSlip && (
        <div className="modal-overlay">
          <div className="modal-box">
            <button className="close-btn" onClick={() => setSelectedSlip(null)}>
              <X size={20} />
            </button>

            <h2>Salary Slip</h2>

            <p><strong>Employee:</strong> {selectedSlip.employee.fullName}</p>
            <p><strong>Role:</strong> {selectedSlip.employee.role}</p>
            <p><strong>Department:</strong> {selectedSlip.employee.department}</p>

            <hr />

            <p><strong>Basic Salary:</strong> ₹{selectedSlip.basePay.toLocaleString()}</p>
            <p><strong>Allowances:</strong> ₹{selectedSlip.allowances}</p>
            <p><strong>Deductions:</strong> -₹{selectedSlip.deductions}</p>

            <h3>
              Net Salary: ₹
              {(
                selectedSlip.basePay +
                selectedSlip.allowances -
                selectedSlip.deductions
              ).toLocaleString()}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
