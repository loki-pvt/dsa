import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { registerUser } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [showSuccessModal, setShowSuccessModal] = useState(false);

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await registerUser({
                name,
                email,
                password
            });

            setShowSuccessModal(true);

        } catch (error) {

            console.error(error);

            alert(
                "Registration Failed"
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
                          className="btn btn-warning me-2 fw-bold"
                      >
                          Home
                      </Link>

                  </div>

                </div>
            </nav>

            {/* Register Section */}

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
                        width: "700px",
                        background: "rgba(255,255,255,0.1)",
                        backdropFilter: "blur(10px)",
                        borderRadius: "20px",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.3)"
                    }}
                >

                    <div className="card-body p-5">

                        <h2
                            className="text-center fw-bold mb-4 text-white"
                        >
                            Create Account
                        </h2>

                        <form
                            onSubmit={handleSubmit}
                        >

                            <div className="mb-3">

                                <label
                                    className="form-label fw-semibold text-white"
                                >
                                    Name
                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Enter your name"
                                    value={name}
                                    onChange={(e) =>
                                        setName(
                                            e.target.value
                                        )
                                    }
                                    required
                                />

                            </div>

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
                                Register
                            </button>

                        </form>

                        <hr />

                        <p
                            className="text-center mb-0 text-white"
                        >
                            Already have an account?{" "}
                            <Link
                                  to="/login"
                                  className="btn btn-warning fw-bold me-2"
                              >
                                  Login
                              </Link>

                        </p>

                    </div>

                </div>

            </section>
            {
                showSuccessModal && (

                    <div
                        style={{
                            position: "fixed",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            background: "rgba(0,0,0,0.6)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            zIndex: 9999
                        }}
                    >

                        <div
                            style={{
                                width: "450px",
                                background:
                                    "rgba(255,255,255,0.12)",
                                backdropFilter:
                                    "blur(15px)",
                                borderRadius: "20px",
                                padding: "30px",
                                color: "white",
                                textAlign: "center",
                                boxShadow:
                                    "0 8px 32px rgba(0,0,0,0.4)"
                            }}
                        >

                            <h3 className="mb-3">
                                Registration Successful
                            </h3>

                            <p className="mb-4">
                                Your account has been created successfully.
                            </p>

                            <div>

                                <button
                                    className="btn btn-warning me-3"
                                    onClick={() =>
                                        navigate("/login")
                                    }
                                >
                                    Login
                                </button>

                                <button
                                    className="btn btn-outline-light"
                                    onClick={() =>
                                        navigate("/")
                                    }
                                >
                                    Home
                                </button>

                            </div>

                        </div>

                    </div>

                )
            }
            {/* Footer */}
          <footer
              className="text-center text-white py-4"
              style={{
                  backgroundColor: "#0f172a"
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

export default Register;