import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] =
        useState("");

    const [password, setPassword] =
        useState("");

    const [message, setMessage] =
        useState("");

    const [messageType, setMessageType] =
        useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const loginData = {
                email,
                password
            };

            const response =
                await loginUser(loginData);

            localStorage.setItem(
                "token",
                response.token
            );

            setMessage(
                response.message ||
                "Login Successful"
            );

            setMessageType(
                "success"
            );

            setTimeout(() => {

                navigate(
                    "/dashboard"
                );

            }, 1000);

        } catch (error) {

            console.error(error);

            setMessage(
                "Invalid Email or Password"
            );

            setMessageType(
                "danger"
            );
        }
    };

    return (

        <div>

            {/* Navbar */}

            <nav
                className="navbar navbar-expand-lg navbar-dark"
                style={{
                    background:
                        "linear-gradient(90deg, #0f172a, #1e3a8a)"
                }}
            >
                <div className="container-fluid px-5">

                    <Link
                        to="/"
                        className="navbar-brand fw-bold fs-3"
                    >
                        DSA Tracker
                    </Link>

                    <div>

                        <Link
                            to="/"
                            className="btn btn-warning fw-bold"
                        >
                            Home
                        </Link>

                    </div>

                </div>
            </nav>

            {/* Login Section */}

            <section
                className="d-flex align-items-center justify-content-center"
                style={{
                    minHeight: "90vh",
                    background:
                        "linear-gradient(135deg, #1e40af, #0f172a)"
                }}
            >

                <div
                    className="p-5"
                    style={{
                        width: "100%",
                        maxWidth: "700px",
                        background:
                            "rgba(255,255,255,0.1)",
                        backdropFilter:
                            "blur(10px)",
                        borderRadius: "20px",
                        boxShadow:
                            "0 8px 32px rgba(0,0,0,0.3)"
                    }}
                >

                    <div className="card-body p-5">

                        <h2
                            className="text-center fw-bold mb-4 text-white"
                        >
                            Welcome Back
                        </h2>

                        <p
                            className="text-center text-light mb-4"
                        >
                            Login to continue your DSA journey
                        </p>

                        {
                            message && (
                                <div
                                    className={`alert alert-${messageType}`}
                                >
                                    {message}
                                </div>
                            )
                        }

                        <form
                            onSubmit={handleSubmit}
                        >

                            <div className="mb-3">

                                <label
                                    className="form-label fw-semibold text-white"
                                >
                                    Email
                                </label>

                                <input
                                    type="email"
                                    className="form-control"
                                    placeholder="Enter your email"
                                    value={email}
                                    onChange={(e) =>
                                        setEmail(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <div className="mb-4">

                                <label
                                    className="form-label fw-semibold text-white"
                                >
                                    Password
                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    placeholder="Enter your password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-warning w-100 fw-bold"
                            >
                                Login
                            </button>

                        </form>

                        <hr />

                        <p
                            className="text-center mb-0 text-white"
                        >
                            Don't have an account?

                            <Link
                                to="/register"
                                className="btn btn-warning ms-2 fw-bold"
                            >
                                Register
                            </Link>

                        </p>

                    </div>

                </div>

            </section>

            {/* Footer */}

            <footer
                className="text-center text-white py-4"
                style={{
                    backgroundColor:
                        "#0f172a"
                }}
            >

                <h5 className="fw-bold">
                    DSA Tracker
                </h5>

                <p className="mb-1">
                    Organize. Learn. Grow.
                </p>

                <small>
                    © 2026 All Rights Reserved
                </small>

            </footer>

        </div>
    );
}

export default Login;