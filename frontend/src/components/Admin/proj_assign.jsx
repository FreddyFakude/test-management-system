import React, { useState, useRef } from "react"
import '../../css/project_assignment.css'
import { FiArrowLeft, FiPlus} from "react-icons/fi";
import { useNavigate } from "react-router-dom";

function ProjectAssignment() {
    const navigate = useNavigate();
    const [expandedRow, setExpandedRow] = useState(null);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
    const wrapperRef = useRef(null);
    const [showModal, setShowModal] = useState(false);
    const [activeUser, setActiveUser] = useState(null);
    const allProjects = ["Project 001", "Project 002", "Internal QA", "Demo App", "Website Revamp"];



    const users = [
        {
            id: "009",
            name: "Jane",
            surname: "Jane",
            email: "JDoe@email.com",
            username: "JDoe@email.com",
            projects: ["Project 001", "Project 002", "Internal QA"]
        },
        {
            id: "003",
            name: "Maria",
            surname: "Pop",
            email: "MPop@email.com",
            username: "25ADMPop",
            projects: ["Project 001", "Project Demo", "Internal QA"]
        }
    ];

    const toggleDropdown = (id, e) => {
        if (expandedRow === id) {
            setExpandedRow(null);
        } else {
            const rect = e.target.getBoundingClientRect();
            const wrapperRect = wrapperRef.current.getBoundingClientRect();
            setDropdownPosition({
                top: rect.bottom - wrapperRect.top,
                left: rect.left - wrapperRect.left
            });
            setExpandedRow(id);
        }
    };

    return(
                <div className="pa-wrapper" ref={wrapperRef}>

    <div className="pa-back-container">
        <button className="pa-back-btn" onClick={() => navigate("/admin_dash")}>
            <FiArrowLeft style={{ marginRight: "8px" }} /> Back
        </button>
    </div>

            <div className="pa-top-bar">
                <div className="pa-search-box">
                    <input
                        type="text"
                        placeholder="Search by username/email address"
                        className="pa-search-input"
                    />
                </div>
                {/* <button className="pa-new-req-btn" onClick={() => navigate("/new_test")}><FiPlus />New Requirement</button> */}
            </div>

            <table className="pa-table">
                <thead>
                    <tr className="pa-table-header">
                        <th>ID</th>
                        <th>Name</th>
                        <th>Surname</th>
                        <th>Email</th>
                        <th>Username</th>
                        <th>Projects</th>
                    </tr>
                </thead>

                <tbody>
                    {users.map((user) => (
                        <tr key={user.id} className="pa-table-row">
                            <td>{user.id}</td>
                            <td>{user.name}</td>
                            <td>{user.surname}</td>
                            <td>{user.email}</td>
                            <td>{user.username}</td>
                            <td>
                                <div
                                    className="pa-project-dropdown-btn"
                                    onClick={(e) => toggleDropdown(user.id, e)}
                                >
                                    Projects <span className="pa-arrow">{expandedRow === user.id ? "▲" : "▼"}</span>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

                {expandedRow && (
                    <div
                        className="pa-project-dropdown-menu"
                        style={{ top: dropdownPosition.top, left: dropdownPosition.left }}
                    >
                    {users.find(u => u.id === expandedRow).projects.map((project, idx) => (
                        <div key={idx} className="pa-project-menu-item">{project}</div>
                    ))}

                    <div
                        className="pa-add-project-link"
                        onClick={() => {
                        setActiveUser(expandedRow);
                setShowModal(true);
                setExpandedRow(null);
                }}>
                    + Assign new project
                    </div>
                </div>
                )}

                {showModal && (
    <div className="pa-modal-overlay">
        <div className="pa-modal">
            <h3>Select a Project</h3>

            <select
                className="pa-modal-select"
                onChange={(e) => {
                    const selected = e.target.value;
                    if (!selected) return;

                    const updatedUsers = [...users];
                    const userIndex = updatedUsers.findIndex(u => u.id === activeUser);

                    if (!updatedUsers[userIndex].projects.includes(selected)) {
                        updatedUsers[userIndex].projects.push(selected);
                    }

                    setShowModal(false);
                }}
            >
                <option value="">-- Choose a project --</option>
                {allProjects.map((project, idx) => (
                    <option key={idx} value={project}>{project}</option>
                ))}
            </select>

            <button className="pa-modal-close" onClick={() => setShowModal(false)}>Close</button>
        </div>
    </div>
)}


        </div>
    )
}
export default ProjectAssignment