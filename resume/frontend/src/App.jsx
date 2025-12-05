import { useState } from "react";
// PAGES
import Login from "./pages/Login.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";
import ResumePage from "./pages/ResumePage.jsx";
import EmployeesPage from "./pages/EmployeesPage.jsx";
import AttendancePage from "./pages/AttendancePage.jsx";
import PayrollPage from "./pages/PayrollPage.jsx";
import LeavePage from "./pages/LeavePage.jsx";
import Settings from "./pages/Settings.jsx";
import ProfilePage from "./pages/ProfilePages.jsx";

// TOPBAR (Logout on right)
const Topbar = ({ onLogout }) => (
  <header className="topbar-fixed">
    <div></div>
  </header>
);

const App = () => {
  const [user, setUser] = useState(null);

  // ⭐ NEW — store upcoming leave data sent from Dashboard
  const [leaveData, setLeaveData] = useState(null);

  const [activePage, setActivePageState] = useState("dashboard");

  // ⭐ UPDATED — allow setActivePage("leave", data)
  const handleSetActivePage = (page, data = null) => {
    if (page === "leave" && data) {
      setLeaveData(data);
    }
    setActivePageState(page);
  };

  // ⭐ LOGOUT HANDLER — THIS ACTUALLY LOGS OUT
  const handleLogout = () => {
    setUser(null);              // user cleared → App shows Login
    setActivePageState("login");
  };

  // LOGIN FIRST
  if (!user) {
    return (
      <Login
        onLogin={(userInfo) => {
          setUser(userInfo);
          setActivePageState("dashboard");
        }}
      />
    );
  }

  // PAGE ROUTING
  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return (
          <DashboardPage
            setActivePage={handleSetActivePage}
            onLogout={handleLogout}      // ⭐ pass logout down
          />
        );

      case "resume":
        return <ResumePage setActivePage={handleSetActivePage} />;

      case "employees":
        return <EmployeesPage setActivePage={handleSetActivePage} />;

      case "attendance":
        return <AttendancePage setActivePage={handleSetActivePage} />;

      case "payroll":
        return <PayrollPage setActivePage={handleSetActivePage} />;

      case "leave":
        return (
          <LeavePage
            setActivePage={handleSetActivePage}
            incomingLeaves={leaveData} // ⭐ SEND DATA TO LEAVE PAGE
          />
        );

      case "Logout":
        return <Login setActivePage={handleSetActivePage} />;

      case "settings":
        return <Settings setActivePage={handleSetActivePage} />;

      case "profile":
        return <ProfilePage setActivePage={handleSetActivePage} />;

      default:
        return <DashboardPage setActivePage={handleSetActivePage} />;
    }
  };

  return (
    <div className="app-wrapper">
      <Topbar onLogout={handleLogout} />
      <div className="page-content">{renderPage()}</div>
    </div>
  );
};

export default App;

























































































