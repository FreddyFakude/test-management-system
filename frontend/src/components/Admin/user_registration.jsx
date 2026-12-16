import React, { useState } from "react";
import '../../css/user_reg.css';
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useNavigate } from "react-router-dom";

function UserRegistration() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    email: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post("http://127.0.0.1:5000/register", {
      first_name: formData.firstName,
      surname: formData.surname,
      email: formData.email
    });

    toast.success(response.data.message);

    setFormData({ firstName: "", surname: "", email: "" });

  } catch (error) {
    toast.error(error.response?.data?.message || "Registration failed");
  }
};

  return (
    <div className="register-container">
      <form className="register-box" onSubmit={handleSubmit}>
        <div className="top-bar"></div>
        <h1 className="register-title">User Registration</h1>

        <label>First Name:</label>
        <input
          type="text"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
        />

        <label>Surname:</label>
        <input
          type="text"
          name="surname"
          value={formData.surname}
          onChange={handleChange}
        />

        <label>Email Address:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />

        <div className="button-row">
          <button type="submit" className="register-btn">
            Register
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={() => navigate("/add_user")}
          >
            Cancel
          </button>
        </div>

        <div className="bottom-bar"></div>
      </form>

      <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
    />
    </div>
  );
}

export default UserRegistration;
