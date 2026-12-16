import React from "react";
import { useNavigate } from "react-router-dom";
import '../css/landing.css';

function TMSLanding() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div className="landing-box">
        <h1 className="landing-title">Welcome to the Testing Management System</h1>
        <p className="landing-slogan">"Simplifying your testing workflow, one click at a time!"</p>

        <div className="landing-buttons">
          <button
            className="admin-btn"
            onClick={() => navigate("/admin_dash")} 
          >
            Admin
          </button>

          <button
            className="user-btn"
            onClick={() => navigate("/login")} // User -> login
          >
            User
          </button>
        </div>
      </div>
    </div>
  );
}

export default TMSLanding;
