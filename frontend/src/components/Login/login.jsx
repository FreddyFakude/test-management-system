import React, { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';
import '../../css/login.css';
import logo from '../../assets/logoipsum-410.png';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const togglePassword = () => {
        setShowPassword(prev => !prev);
    };

    const isFormValid = username.trim() !== "" && password.trim() !== "";

    const navigate = useNavigate();

    const handleLogin = () => {
        if (isFormValid) {
            navigate('/user_dash');
        }
    };

    return (
        <>
            <div className="login-page">

                <div className="left-side"></div>

                <div className="right-side">
                    <div className="login-form-container">

                        <div className="top-row">
                            <img src={logo} className="logo" alt="logo" />
                            <div className="vertical-line"></div>
                            <h1 className="form-heading">Testing Management System</h1>
                        </div>

                        <label>Username:</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} />

                        <label>Password:</label>
                        <div className="password-container">
                            <input type={showPassword ? "text" : "password"} id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                            
                            <span className="toggle-password" onClick={togglePassword}>
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </span>
                        </div>

                        <button disabled={!isFormValid} onClick={handleLogin}>LOGIN</button>

                    </div>
                </div>

            </div>
        </>
    );
}

export default Login;
