// import React, { useEffect, useState } from "react";
// import "../styles/Attendance.css";

// export default function Attendance({ setActivePage }) {

//   const [stats, setStats] = useState({
//     present: 0,
//     absent: 0,
//     late: 0,
//     totalEmployees: 0,
//   });

//   const [recentAttendance, setRecentAttendance] = useState([]);
//   const [selectedDayAttendance, setSelectedDayAttendance] = useState([]);

//   const [todayStats, setTodayStats] = useState({
//     present: 0,
//     absent: 0,
//     late: 0,
//   });

//   const [daysInMonth, setDaysInMonth] = useState([]);
//   const today = new Date().getDate();
//   const monthName = new Date().toLocaleString("default", { month: "long" });
//   const year = new Date().getFullYear();
//   const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

//   /* ----------------------------------------------------
//      ⭐ FETCH REAL ATTENDANCE FROM BACKEND
//   ---------------------------------------------------- */
//   const loadAttendance = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/attendance");
//       const data = await res.json();

//       setStats({
//         present: data.presentToday,
//         absent: data.absentToday,
//         late: data.lateArrivals,
//         totalEmployees: data.presentToday + data.absentToday + data.lateArrivals,
//       });

//       setTodayStats({
//         present: data.presentToday,
//         absent: data.absentToday,
//         late: data.lateArrivals,
//       });

//       setRecentAttendance(data.recent);

//     } catch (err) {
//       console.log("Attendance fetch error:", err);
//     }
//   };

//   /* ----------------------------------------------------
//      ⭐ UPDATE EMPLOYEE STATUS
//   ---------------------------------------------------- */
//   const updateStatus = async (item, newStatus) => {
//     try {
//       await fetch(`http://localhost:5000/api/attendance/${item._id}`, {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({ status: newStatus }),
//       });

//       loadAttendance(); // refresh UI
//     } catch (err) {
//       console.log("Update error:", err);
//     }
//   };

//   /* ----------------------------------------------------
//      ⭐ INIT PAGE
//   ---------------------------------------------------- */
//   useEffect(() => {
//     loadAttendance();

//     const year = new Date().getFullYear();
//     const month = new Date().getMonth();
//     const totalDays = new Date(year, month + 1, 0).getDate();
//     setDaysInMonth([...Array(totalDays).keys()].map((x) => x + 1));
//   }, []);

//   const presentPercent =
//     stats.totalEmployees === 0
//       ? 0
//       : Math.round((todayStats.present / stats.totalEmployees) * 100);

//   const absentPercent =
//     stats.totalEmployees === 0
//       ? 0
//       : Math.round((todayStats.absent / stats.totalEmployees) * 100);

//   const latePercent =
//     stats.totalEmployees === 0
//       ? 0
//       : Math.round((todayStats.late / stats.totalEmployees) * 100);

//   const handleDayClick = (day) => {
//     const month = String(new Date().getMonth() + 1).padStart(2, "0");
//     const formatted = `${year}-${month}-${String(day).padStart(2, "0")}`;

//     const match = recentAttendance.filter((item) =>
//       item.date.startsWith(formatted)
//     );

//     setSelectedDayAttendance(match);
//   };

//   return (
//     <div className="attendance-page">
//       <div className="attendance-topbar-left">
//         <button
//           className="attendance-home-btn"
//           onClick={() => setActivePage("dashboard")}
//         >
//           ⬅ Home
//         </button>
//       </div>

//       <h1>Attendance Overview</h1>
//       <p className="subtitle">Real-time attendance tracking for employees.</p>

//       {/* TOP CARDS */}
//       <div className="attendance-cards">
//         <div className="a-card present">
//           <h2>{presentPercent}%</h2>
//           <p>Present Today</p>
//           <span>{todayStats.present} / {stats.totalEmployees}</span>
//         </div>

//         <div className="a-card absent">
//           <h2>{absentPercent}%</h2>
//           <p>Absent Today</p>
//           <span>{todayStats.absent} employees</span>
//         </div>

//         <div className="a-card late">
//           <h2>{latePercent}%</h2>
//           <p>Late Arrivals</p>
//           <span>{todayStats.late} employees</span>
//         </div>

//         <div className="a-card total">
//           <h2>{stats.totalEmployees}</h2>
//           <p>Total Employees</p>
//           <span>Company-wide</span>
//         </div>
//       </div>

//       {/* RECENT TABLE */}
//       <div className="recent-attendance-box">
//         <h2>Recent Attendance</h2>
//         <table className="attendance-table">
//           <thead>
//             <tr>
//               <th>Date</th>
//               <th>Employee</th>
//               <th>Check In</th>
//               <th>Check Out</th>
//               <th>Status</th>
//               <th>Change</th>
//             </tr>
//           </thead>

//           <tbody>
//             {recentAttendance.map((item, idx) => {
//               const statusClass = item.status.toLowerCase().replace(/\s+/g, "-");
//               return (
//                 <tr key={idx}>
//                   <td>{item.date}</td>
//                   <td>{item.name}</td>
//                   <td>{item.checkIn}</td>
//                   <td>{item.checkOut}</td>
//                   <td>
//                     <span className={`att-status ${statusClass}`}>
//                       {item.status}
//                     </span>
//                   </td>

//                   {/* ⭐ CHANGE STATUS BUTTONS */}
//                   <td>
//                     <select
//                       onChange={(e) => updateStatus(item, e.target.value)}
//                       defaultValue={item.status}
//                     >
//                       <option value="Present">Present</option>
//                       <option value="Absent">Absent</option>
//                       <option value="Late">Late</option>
//                       <option value="In Office">In Office</option>
//                     </select>
//                   </td>

//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       {/* ⭐ UPDATED CALENDAR */}
//       <div className="calendar-container">
//         <h2>Monthly Calendar – {monthName} {year}</h2>

//         <div className="weekday-row">
//           {weekdays.map((d) => (
//             <div key={d} className="weekday">{d}</div>
//           ))}
//         </div>

//         <div className="calendar-grid-7">
//           {daysInMonth.map((day) => {
//             const month = String(new Date().getMonth() + 1).padStart(2, "0");
//             const record = recentAttendance.find((r) =>
//               r.date.startsWith(`${year}-${month}-${String(day).padStart(2, "0")}`)
//             );

//             let colorClass = "";
//             if (record) {
//               if (record.status === "Present") colorClass = "day-present";
//               else if (record.status === "Absent") colorClass = "day-absent";
//               else if (record.status === "Late") colorClass = "day-late";
//             }

//             return (
//               <div
//                 key={day}
//                 className={`calendar-day ${today === day ? "today" : ""} ${colorClass}`}
//                 onClick={() => handleDayClick(day)}
//               >
//                 {day}
//               </div>
//             );
//           })}
//         </div>
//       </div>

//       {/* CLICKED DAY ATTENDANCE BOX */}
//       {selectedDayAttendance.length > 0 && (
//         <div className="selected-day-box">
//           <h3>Attendance for selected date</h3>

//           <table className="attendance-table small-table">
//             <thead>
//               <tr>
//                 <th>Employee</th>
//                 <th>Check In</th>
//                 <th>Check Out</th>
//                 <th>Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               {selectedDayAttendance.map((item, idx) => (
//                 <tr key={idx}>
//                   <td>{item.name}</td>
//                   <td>{item.checkIn}</td>
//                   <td>{item.checkOut}</td>
//                   <td>{item.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       )}

//     </div>
//   );
// }
















































import React, { useEffect, useState } from "react";
import "../styles/Attendance.css";

export default function Attendance({ setActivePage }) {

  const [stats, setStats] = useState({
    present: 0,
    absent: 0,
    late: 0,
    totalEmployees: 0,
  });

  const [recentAttendance, setRecentAttendance] = useState([]);
  const [selectedDayAttendance, setSelectedDayAttendance] = useState([]);

  const [todayStats, setTodayStats] = useState({
    present: 0,
    absent: 0,
    late: 0,
  });

  const [daysInMonth, setDaysInMonth] = useState([]);
  const today = new Date().getDate();
  const monthName = new Date().toLocaleString("default", { month: "long" });
  const year = new Date().getFullYear();
  const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  /* ----------------------------------------------------
     ⭐ FETCH REAL ATTENDANCE FROM BACKEND
  ---------------------------------------------------- */
  const loadAttendance = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/attendance");
      const data = await res.json();

      setStats({
        present: data.presentToday,
        absent: data.absentToday,
        late: data.lateArrivals,
        totalEmployees: data.presentToday + data.absentToday + data.lateArrivals,
      });

      setTodayStats({
        present: data.presentToday,
        absent: data.absentToday,
        late: data.lateArrivals,
      });

      // ⭐ SORT: Present → Late → Absent
      const sorted = [...data.recent].sort((a, b) => {
        const order = { Present: 1, "In Office": 1, Late: 2, Absent: 3 };
        return order[a.status] - order[b.status];
      });

      setRecentAttendance(sorted);

    } catch (err) {
      console.log("Attendance fetch error:", err);
    }
  };

  /* ----------------------------------------------------
     ⭐ UPDATE EMPLOYEE STATUS
  ---------------------------------------------------- */
  const updateStatus = async (item, newStatus) => {
    try {
      await fetch(`http://localhost:5000/api/attendance/${item._id}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });

      loadAttendance(); // refresh UI
    } catch (err) {
      console.log("Update error:", err);
    }
  };

  /* ----------------------------------------------------
     ⭐ INIT PAGE
  ---------------------------------------------------- */
  useEffect(() => {
    loadAttendance();

    const year = new Date().getFullYear();
    const month = new Date().getMonth();
    const totalDays = new Date(year, month + 1, 0).getDate();
    setDaysInMonth([...Array(totalDays).keys()].map((x) => x + 1));
  }, []);

  const presentPercent =
    stats.totalEmployees === 0
      ? 0
      : Math.round((todayStats.present / stats.totalEmployees) * 100);

  const absentPercent =
    stats.totalEmployees === 0
      ? 0
      : Math.round((todayStats.absent / stats.totalEmployees) * 100);

  const latePercent =
    stats.totalEmployees === 0
      ? 0
      : Math.round((todayStats.late / stats.totalEmployees) * 100);

  const handleDayClick = (day) => {
    const month = String(new Date().getMonth() + 1).padStart(2, "0");
    const formatted = `${year}-${month}-${String(day).padStart(2, "0")}`;

    const match = recentAttendance.filter((item) =>
      item.date.startsWith(formatted)
    );

    setSelectedDayAttendance(match);
  };

  return (
    <div className="attendance-page">
      <div className="attendance-topbar-left">
        <button
          className="attendance-home-btn"
          onClick={() => setActivePage("dashboard")}
        >
          ⬅ Home
        </button>
      </div>

      <h1>Attendance Overview</h1>
      <p className="subtitle">Real-time attendance tracking for employees.</p>

      {/* TOP CARDS */}
      <div className="attendance-cards">
        <div className="a-card present">
          <h2>{presentPercent}%</h2>
          <p>Present Today</p>
          <span>{todayStats.present} / {stats.totalEmployees}</span>
        </div>

        <div className="a-card absent">
          <h2>{absentPercent}%</h2>
          <p>Absent Today</p>
          <span>{todayStats.absent} employees</span>
        </div>

        <div className="a-card late">
          <h2>{latePercent}%</h2>
          <p>Late Arrivals</p>
          <span>{todayStats.late} employees</span>
        </div>

        <div className="a-card total">
          <h2>{stats.totalEmployees}</h2>
          <p>Total Employees</p>
          <span>Company-wide</span>
        </div>
      </div>

      {/* RECENT TABLE */}
      <div className="recent-attendance-box">
        <h2>Recent Attendance</h2>
        <table className="attendance-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Employee</th>
              <th>Check In</th>
              <th>Check Out</th>
              <th>Status</th>
              <th>Change</th>
            </tr>
          </thead>

          <tbody>
            {recentAttendance.map((item, idx) => {
              const statusClass = item.status.toLowerCase().replace(/\s+/g, "-");
              return (
                <tr key={idx}>
                  <td>{item.date}</td>
                  <td>{item.name}</td>
                  <td>{item.checkIn}</td>
                  <td>{item.checkOut}</td>
                  <td>
                    <span className={`att-status ${statusClass}`}>
                      {item.status}
                    </span>
                  </td>

                  {/* ⭐ CHANGE STATUS BUTTONS */}
                  <td>
                    <select
                      onChange={(e) => updateStatus(item, e.target.value)}
                      defaultValue={item.status}
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                      <option value="In Office">In Office</option>
                    </select>
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* ⭐ UPDATED CALENDAR */}
      <div className="calendar-container">
        <h2>Monthly Calendar – {monthName} {year}</h2>

        <div className="weekday-row">
          {weekdays.map((d) => (
            <div key={d} className="weekday">{d}</div>
          ))}
        </div>

        <div className="calendar-grid-7">
          {daysInMonth.map((day) => {
            const month = String(new Date().getMonth() + 1).padStart(2, "0");
            const record = recentAttendance.find((r) =>
              r.date.startsWith(`${year}-${month}-${String(day).padStart(2, "0")}`)
            );

            let colorClass = "";
            if (record) {
              if (record.status === "Present") colorClass = "day-present";
              else if (record.status === "Absent") colorClass = "day-absent";
              else if (record.status === "Late") colorClass = "day-late";
            }

            return (
              <div
                key={day}
                className={`calendar-day ${today === day ? "today" : ""} ${colorClass}`}
                onClick={() => handleDayClick(day)}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>

      {/* CLICKED DAY ATTENDANCE BOX */}
      {selectedDayAttendance.length > 0 && (
        <div className="selected-day-box">
          <h3>Attendance for selected date</h3>

          <table className="attendance-table small-table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {selectedDayAttendance.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.name}</td>
                  <td>{item.checkIn}</td>
                  <td>{item.checkOut}</td>
                  <td>{item.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
}
