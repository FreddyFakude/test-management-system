import React, { useState, useEffect } from "react";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../css/user_reg.css";

function SetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [token, setToken] = useState("");
  const [invalidToken, setInvalidToken] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
  const params = new URLSearchParams(location.search);
  const tokenFromUrl = params.get("token");
  if (!tokenFromUrl) {
    toast.error("Invalid link");
    setInvalidToken(true);
    navigate("/");
  } else {
    setToken(tokenFromUrl);
  }
}, [location, navigate]);

const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    toast.error("Passwords do not match");
    return;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    toast.error(passwordError);
    return;
  }

  if (!token) {
    toast.error("Missing token. Please use the link from your email.");
    return;
  }

  try {
    const response = await axios.post("http://127.0.0.1:5000/set-password", {
      token,
      password,
    });

    toast.success(response.data.message);
    navigate("/");
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to set password");
  }
};

  return (
    <div className="register-container">
      {invalidToken ? (
        <p>Invalid or missing token. Please use the link sent to your email.</p>
      ) : (
        <form className="register-box" onSubmit={handleSubmit}>
          <h1 className="register-title">Set Your Password</h1>

          <label>New Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <label>Confirm Password:</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <div className="button-row">
            <button type="submit" className="register-btn">
              Set Password
            </button>
          </div>
        </form>
      )}

      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} />
    </div>
  );
}

export default SetPassword;
