import React, { useEffect, useState } from "react";
import "../styles/Employees.css";

const API_BASE = "/api";
async function apiRequest(path, opts = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...opts,
  });
  if (!res.ok) throw new Error(await res.text());
  if (res.status === 204) return null;
  return res.json();
}

const defaultForm = {
  fullName: "",
  email: "",
  role: "",
  department: "",
  salary: "",
  status: "Active",
};

export default function EmployeesPage({ setActivePage }) {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState(defaultForm);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ⭐ NEW STATES FOR EDIT + VIEW
  const [editData, setEditData] = useState(null);
  const [viewData, setViewData] = useState(null);

  const loadEmployees = async (q = "") => {
    try {
      setLoading(true);
      const path = q ? `/employees?search=${encodeURIComponent(q)}` : "/employees";
      setEmployees(await apiRequest(path));
    } catch (err) {
      console.error(err);
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await apiRequest("/employees", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          salary: Number(form.salary || 0),
        }),
      });
      setForm(defaultForm);
      loadEmployees();
      alert("Employee added");
    } catch (err) {
      alert("Failed to add employee");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete employee?")) return;
    try {
      await apiRequest(`/employees/${id}`, { method: "DELETE" });
      loadEmployees();
    } catch (err) {
      alert("Delete failed");
    }
  };

  // ⭐ SAVE EDIT (MAIN FIX)
  const saveEdit = async () => {
    try {
      const updateBody = {
        fullName: editData.fullName,
        email: editData.email,
        role: editData.role,
        department: editData.department,
        salary: Number(editData.salary || 0),
        status: editData.status,
      };

      await apiRequest(`/employees/${editData._id}`, {
        method: "PUT",
        body: JSON.stringify(updateBody),
      });

      setEditData(null);
      loadEmployees();
      alert("Employee updated");
    } catch (err) {
      alert("Update failed");
    }
  };

  return (
    <div className="employees-page">

      {/* HOME BUTTON */}
      <div className="employees-topbar-left">
        <button
          className="employees-home-btn"
          onClick={() => setActivePage("dashboard")}
        >
          ⬅ Home
        </button>
      </div>

      <h1>Employee Management</h1>

      <div className="employees-controls">
        <input
          className="emp-search"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && loadEmployees(search)}
        />
        <button className="btn-ghost" onClick={() => { setSearch(""); loadEmployees(); }}>
          Clear
        </button>
      </div>

      <div className="layout-two-col">

        {/* ADD FORM */}
        <div className="card emp-form-card">
          <h3>Add Employee</h3>
          <form onSubmit={handleSubmit} className="emp-form">
            <input placeholder="Full Name" value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })} />

            <input placeholder="Email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />

            <input placeholder="Role" value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })} />

            <input placeholder="Department" value={form.department}
              onChange={(e) => setForm({ ...form, department: e.target.value })} />

            <input placeholder="Salary" type="number" value={form.salary}
              onChange={(e) => setForm({ ...form, salary: e.target.value })} />

            <button className="primary">Save</button>
          </form>
        </div>

        {/* EMPLOYEE TABLE */}
        <div className="card emp-table-card">
          <h3>Employee List</h3>

          {loading ? (
            <p>Loading…</p>
          ) : (
            <table className="emp-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Role</th>
                  <th>Dept</th>
                  <th>Email</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {employees.map((emp) => (
                  <tr key={emp._id}>
                    <td>{emp.fullName}</td>
                    <td>{emp.role}</td>
                    <td>{emp.department}</td>
                    <td>{emp.email}</td>
                    <td>{emp.status}</td>

                    <td>
                      {/* ⭐ VIEW */}
                      <button className="icon-btn view"
                        onClick={() => setViewData(emp)}>👁</button>

                      {/* ⭐ EDIT */}
                      <button className="icon-btn edit"
                        onClick={() => setEditData({ ...emp })}>✏️</button>

                      {/* ⭐ DELETE */}
                      <button className="icon-btn delete"
                        onClick={() => handleDelete(emp._id)}>🗑</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>

      {/* =============== VIEW MODAL =============== */}
      {viewData && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h2>Employee Details</h2>

            <p><b>Name:</b> {viewData.fullName}</p>
            <p><b>Email:</b> {viewData.email}</p>
            <p><b>Role:</b> {viewData.role}</p>
            <p><b>Department:</b> {viewData.department}</p>
            <p><b>Salary:</b> {viewData.salary}</p>
            <p><b>Status:</b> {viewData.status}</p>

            <button className="primary" onClick={() => setViewData(null)}>
              Close
            </button>
          </div>
        </div>
      )}

      {/* =============== EDIT MODAL — ⭐ NOW WORKING =============== */}
      {editData && (
        <div className="modal-backdrop">
          <div className="modal-box">
            <h2>Edit Employee</h2>

            <input value={editData.fullName}
              onChange={(e) => setEditData({ ...editData, fullName: e.target.value })} />

            <input value={editData.email}
              onChange={(e) => setEditData({ ...editData, email: e.target.value })} />

            <input value={editData.role}
              onChange={(e) => setEditData({ ...editData, role: e.target.value })} />

            <input value={editData.department}
              onChange={(e) => setEditData({ ...editData, department: e.target.value })} />

            <input type="number" value={editData.salary}
              onChange={(e) => setEditData({ ...editData, salary: e.target.value })} />

            <button className="primary" onClick={saveEdit}>
              Save Changes
            </button>

            <button className="btn-ghost" onClick={() => setEditData(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
























