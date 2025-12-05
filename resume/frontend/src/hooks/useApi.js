
// const BASE_URL = "http://localhost:5000/api";

// /* ---------------- REQUEST WRAPPER ---------------- */
// export async function request(url, options = {}) {
//   const res = await fetch(BASE_URL + url, {
//     headers: { "Content-Type": "application/json" },
//     ...options,
//   });

//   return res.json();
// }

// /* ---------------- EMPLOYEES ---------------- */
// export function getEmployees(q = "") {
//   return request("/employees" + (q ? `?q=${encodeURIComponent(q)}` : ""));
// }

// export function addEmployee(payload) {
//   return request("/employees", {
//     method: "POST",
//     body: JSON.stringify(payload),
//   });
// }

// /* ---------------- ATTENDANCE ---------------- */
// export function addAttendance(payload) {
//   return request("/attendance", {
//     method: "POST",
//     body: JSON.stringify(payload),
//   });
// }

// export function getRecentAttendance() {
//   return request("/attendance/recent");
// }

// /* ---------------- LEAVE ---------------- */
// export function applyLeave(payload) {
//   return request("/leave", {
//     method: "POST",
//     body: JSON.stringify(payload),
//   });
// }

// export function getPendingLeaves() {
//   return request("/leave/pending");
// }

// export function approveLeave(id) {
//   return request(`/leave/${id}/approve`, { method: "PATCH" });
// }

// export function rejectLeave(id) {
//   return request(`/leave/${id}/reject`, { method: "PATCH" });
// }

// /* ⭐ ADDED: GET ALL LEAVES (for View All) */
// export function getAllLeaves() {
//   return request("/leave");
// }

// /* ---------------- ✅ FIXED PAYROLL API ---------------- */

// // GET payroll (with optional filters)
// export function getPayroll(month = "", year = "") {
//   let q = "";
//   if (month) q += `month=${month}`;
//   if (year) q += (q ? "&" : "") + `year=${year}`;

//   return request("/payroll" + (q ? `?${q}` : ""));
// }

// // PROCESS PAYROLL (backend route = /process)
// export function generatePayroll(payload) {
//   return request("/payroll/process", {
//     method: "POST",
//     body: JSON.stringify(payload),
//   });
// }

// // UPDATE payroll status (backend route = PATCH /:id)
// export function updatePayrollStatus(id, status) {
//   return request(`/payroll/${id}`, {
//     method: "PATCH",
//     body: JSON.stringify({ status }),
//   });
// }

// /* ---------------- RESUMES ---------------- */
// export function uploadResume(payload) {
//   return request("/resumes", {
//     method: "POST",
//     body: JSON.stringify(payload),
//   });
// }

// export function matchResumes(skillsCsv = "") {
//   return request(
//     "/resumes/match" +
//       (skillsCsv ? `?skills=${encodeURIComponent(skillsCsv)}` : "")
//   );
// }


































const BASE_URL = "http://localhost:5000/api";

/* ---------------- REQUEST WRAPPER ---------------- */
export async function request(url, options = {}) {
  const res = await fetch(BASE_URL + url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  return res.json();
}

/* ---------------- EMPLOYEES ---------------- */
export function getEmployees(q = "") {
  return request("/employees" + (q ? `?q=${encodeURIComponent(q)}` : ""));
}

export function addEmployee(payload) {
  return request("/employees", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

/* ---------------- ATTENDANCE ---------------- */
export function addAttendance(payload) {
  return request("/attendance", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getRecentAttendance() {
  return request("/attendance/recent");
}

/* ---------------- LEAVE ---------------- */
export function applyLeave(payload) {
  return request("/leave", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function getPendingLeaves() {
  return request("/leave/pending");
}

export function approveLeave(id) {
  return request(`/leave/${id}/approve`, { method: "PATCH" });
}

export function rejectLeave(id) {
  return request(`/leave/${id}/reject`, { method: "PATCH" });
}

/* ⭐ GET ALL LEAVES (used for View All + Upcoming Leaves) */
export function getAllLeaves() {
  return request("/leave/all"); // <-- FIXED
}

/* ---------------- PAYROLL ---------------- */
export function getPayroll(month = "", year = "") {
  let q = "";
  if (month) q += `month=${month}`;
  if (year) q += (q ? "&" : "") + `year=${year}`;

  return request("/payroll" + (q ? `?${q}` : ""));
}

export function generatePayroll(payload) {
  return request("/payroll/process", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function updatePayrollStatus(id, status) {
  return request(`/payroll/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });
}

/* ---------------- RESUMES ---------------- */
export function uploadResume(payload) {
  return request("/resumes", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export function matchResumes(skillsCsv = "") {
  return request(
    "/resumes/match" +
      (skillsCsv ? `?skills=${encodeURIComponent(skillsCsv)}` : "")
  );
}



