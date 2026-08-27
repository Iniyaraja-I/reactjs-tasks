import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

function LoginCard() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleLogin = () => {
        if (!email) {
            setErrorMessage("Please enter the username");
        }
        else if (!password) {
            setErrorMessage("Please enter the password");
        }
        else if ((email === "admin@vostok.ae" && password === "Test@123") ||(email === "reena@sar.in" && password === "Test@123")) {
            setErrorMessage("");
            navigate("/dashboard");
        }
        else {
            setErrorMessage("Invalid credentials");
        }
    };
    return (
        <div className="vh-100 d-flex justify-content-center align-items-center bg-gradient-custom">
            <div className="login-card position-relative shadow rounded-4 overflow-hidden">
                <div className="white-shape"></div>

                <div className="position-relative z-2 p-5">
                    <h3 className="fw-bold text-secondary mb-4">Login Details</h3>

                    <div className="input-group mb-3">
                        <span className="input-group-text bg-white border-0">
                            <i className="fas fa-user text-muted"></i>
                        </span>
                        <input
                            type="text"
                            className="form-control bg-light border-0 fw-bold"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Username"
                        />
                    </div>

                    <div className="input-group mb-4">
                        <span className="input-group-text bg-white border-0">
                            <i className="fas fa-lock text-muted"></i>
                        </span>
                        <input
                            type="password"
                            className="form-control bg-light border-0 fw-bold"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                    </div>

                    <button
                        className="btn btn-light w-100 rounded-pill d-flex justify-content-between align-items-center px-4 py-2 fw-bold"
                        onClick={handleLogin}
                    >
                        LOG IN NOW
                        <i className="fas fa-chevron-right text-primary"></i>
                    </button>

                    {errorMessage && (
                        <div className="text-danger mt-3 fw-semibold">
                            {errorMessage}
                        </div>
                    )}

                    <div className="mt-5 text-end text-white small">
                        <div className="mb-1 media">log in via</div>
                        <div className="d-flex justify-content-end icons gap-2">
                            <i className="fab fa-instagram"></i>
                            <i className="fab fa-facebook-f"></i>
                            <i className="fab fa-twitter"></i>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginCard;
