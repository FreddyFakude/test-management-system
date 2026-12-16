import React, { useState } from "react"
import { FiArrowLeft, FiSearch, FiUserPlus } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import '../../css/add_user.css'

function AddUser() {
  const navigate = useNavigate();

  const [users] = useState([
    {
      id: "001",
      name: "Jane",
      surname: "Doe",
      email: "jane.doe@gmail.com",
      username: "janedoe",
      role: "Tester",
    },
    {
      id: "002",
      name: "John",
      surname: "Smith",
      email: "john.smith@gmail.com",
      username: "johnsmith",
      role: "Admin",
    },
    {
      id: "003",
      name: "Sarah",
      surname: "Williams",
      email: "sarah.w@gmail.com",
      username: "sarahw",
      role: "Developer",
    },
  ]);

  return (
    <div className="page-wrapper">

      <div className="user-page-container">

        <div className="top-bar-add">

          {/* LEFT SIDE: Back button + Search */}
          <div className="left-group">
            <button className="back-btn" onClick={() => navigate("/admin_dash")}>
              <FiArrowLeft size={20} />
              Back
            </button>

            <div className="search-wrapper">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search by username/email address"
                className="search-input"
              />
            </div>
          </div>

          <Link to='/user_reg' >
            <button className="add-user-btn">
              <FiUserPlus size={22} />
              Add New User
            </button>
          </Link>

        </div>

        {/* TABLE */}
        <table className="user-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Surname</th>
              <th>Email</th>
              <th>Username</th>
              <th>Role</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={index}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.surname}</td>
                <td>{user.email}</td>
                <td>{user.username}</td>
                <td>{user.role}</td>
                <td>
                  <button className="edit-btn">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  )
}
export default AddUser