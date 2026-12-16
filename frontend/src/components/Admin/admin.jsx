import React, { useState }from 'react'
import { useNavigate } from "react-router-dom";
import { FaUser, FaWrench, FaChartPie, FaArrowCircleLeft } from "react-icons/fa";
import { FiMenu, FiX, FiHome, FiUser } from "react-icons/fi";
import { LuCog } from "react-icons/lu";
import '../../css/admin_dash.css';

function Admin() {

  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { label: "Main Menu", icon: <FiHome /> },
    { label: "User Profiles", icon: <FiUser /> },
  ];


  return (
      <div className="dashboard-container">

      {/* BURGER WHEN SIDEBAR IS CLOSED */}
  {!sidebarOpen && (
    <div className="admin-burger-outside" onClick={() => setSidebarOpen(true)}>
      <FiMenu className="menu-icon" />
    </div>
  )}

  {/* SIDEBAR */}
  <div className={`admin-sidebar ${sidebarOpen ? "open" : "closed"}`}>

    {/* BURGER WHEN SIDEBAR IS OPEN */}
    {sidebarOpen && (
      <div className="admin-burger-inside" onClick={() => setSidebarOpen(false)}>
        <FiX className="menu-icon" />
      </div>
    )}

    {/* MENU LIST */}
    <div className="sidebar-items">
      {menuItems.map((item, index) => (
        <div className="menu-item" key={index}>
          {item.icon}
          {sidebarOpen && <span>{item.label}</span>}
        </div>
      ))}
    </div>

    {/* LOGOUT */}
    <button className="admin-logout-btn" onClick={() => navigate("/")}>
      <FaArrowCircleLeft size={18} />
      {sidebarOpen && "Logout"}
    </button>
  </div>

      {/* MAIN CONTENT */}
      <div className={`dashboard-content ${sidebarOpen ? "shifted" : ""}`}>
        <div className="grid-container">

          <div className="dash-card" onClick={() => navigate("/add_user")}>
            <FaUser className="dash-icon" />
            <p>User Profiles</p>
          </div>

          <div className="dash-card" onClick={() => navigate("/edit-requests")}>
            <LuCog className="dash-icon" />
            <p>Profile Edit Requests</p>
          </div>

          <div className="dash-card" onClick={() => navigate("/project_assignment")}>
            <FaWrench className="dash-icon" />
            <p>Project Assignments</p>
          </div>

          <div className="dash-card" onClick={() => navigate("/analytics")}>
            <FaChartPie className="dash-icon" />
            <p>Analytics</p>
          </div>

        </div>
      </div>
    </div>
  )
}
export default Admin