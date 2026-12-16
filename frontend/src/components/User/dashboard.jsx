import React, { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";
import { MdDashboard, MdManageAccounts } from "react-icons/md";
import { FaFlask, FaClipboardList, FaFileAlt, FaUserCircle } from "react-icons/fa";
import RequirementsManager from "./req_manager";
import TestCasesManager from "./test_case_manager";
import "../../css/dashboard.css";

function Dashboard() {
    
    const [open, setOpen] = useState(true);
    const [activeTab, setActiveTab] = useState("projects");
    const [requirements, setRequirements] = useState([]);

    const menuItems = [
        { label: "Dashboard", icon: <MdDashboard />, page: "dashboard" },
        { label: "Management", icon: <MdManageAccounts />, page: "management" },
        { label: "Requirements", icon: <FaClipboardList />, page: "requirements" },
        { label: "Testing", icon: <FaFlask />, page: "testing" },
        { label: "Defects", icon: <FaFileAlt />, page: "defects" },
    ];

    const renderContent = () => {
        if (activeTab === "projects") {
            return (
                <div className="user-dash-projects-page">
                    <h1 className="user-dash-title">My Projects</h1>
                    <hr />
                    <h3 className="user-dash-overview-label">Overview</h3>

                    <div className="user-dash-overview-grid">
                        <div className="user-dash-overview-card">
                            <h1>1</h1>
                            <p>Defects Assigned<br />to Me</p>
                        </div>

                        <div className="user-dash-overview-card">
                            <h1>1</h1>
                            <p>My Active<br />Defects</p>
                        </div>

                        <div className="user-dash-overview-card">
                            <h1>0</h1>
                            <p>My Blocked<br />Tests</p>
                        </div>

                        <div className="user-dash-overview-card">
                            <h1>0</h1>
                            <p>Tests Assigned<br />to Me</p>
                        </div>
                    </div>
                </div>
            );
        }

        if (activeTab === "requirements") {
            return <RequirementsManager requirements={requirements}
        setRequirements={setRequirements}/>;
        }

        if (activeTab === "testing") {
            return <TestCasesManager requirements={requirements} />;
        }

        return (
            <div className="user-dash-projects-page">
                <h1 className="user-dash-title">{activeTab}</h1>
            </div>
        );
    };


        return (
               <div className="user-dash-wrapper">

            <div className={`user-dash-sidebar ${open ? "open" : "closed"}`}>
                <div className="user-dash-toggle-btn" onClick={() => setOpen(!open)}>
                    {open ? <FiX size={26} /> : <FiMenu size={26} />}
                </div>

                <ul className="user-dash-menu-list">
                    {menuItems.map((item, i) => (
                        <li
                            key={i}
                            className="user-dash-menu-item"
                            onClick={() => setActiveTab(item.page)}
                        >
                            <span className="user-dash-icon">{item.icon}</span>
                            {open && <span className="user-dash-label">{item.label}</span>}
                        </li>
                    ))}
                </ul>
            </div>

            <div className={`user-dash-top-bar ${open ? "shifted" : "expanded"}`}>
                <div className="user-dash-tab-buttons">
                    <button onClick={() => setActiveTab("projects")} className={activeTab === "projects" ? "active" : ""}>
                        My Projects
                    </button>
                    <button onClick={() => setActiveTab("dashboard")} className={activeTab === "dashboard" ? "active" : ""}>
                        My Dashboard
                    </button>
                </div>
            </div>

            <div className={`user-dash-main-content ${open ? "shifted" : "expanded"}`}>
                {renderContent()}
            </div>
        </div>
    ); 
}
export default Dashboard