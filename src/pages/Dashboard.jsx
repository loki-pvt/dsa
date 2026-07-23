import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { getDashboardStats } from "../services/dashboardService";
import { getProfile, uploadProfileImage } from "../services/authService";
import { getMyProblems } from "../services/problemService";

function Dashboard() {

    const navigate = useNavigate();

    const [stats, setStats] = useState(null);

    const [profile, setProfile] = useState(null);

    const [profileImage, setProfileImage] = useState(null);

    const [showFileInput, setShowFileInput] = useState(false);

    const [showLogoutModal, setShowLogoutModal] = useState(false);


    useEffect(() => {

        loadDashboard();
        loadProfile();

    }, []);

    const loadDashboard = async () => {

    try {

        const problems =
            await getMyProblems();

        const easyProblems =
            problems.filter(
                p =>
                    p.difficulty === "Easy" ||
                    p.difficulty === "easy"
            ).length;

        const mediumProblems =
            problems.filter(
                p => p.difficulty === "Medium"
            ).length;

        const hardProblems =
            problems.filter(
                p => p.difficulty === "Hard"
            ).length;

        const topicCounts = {};

        problems.forEach(problem => {

            const topic = problem.topic;

            if (topic) {

                topicCounts[topic] =
                    (topicCounts[topic] || 0) + 1;
            }

        });

        setStats({

            totalProblems: problems.length,

            easyProblems,

            mediumProblems,

            hardProblems,

            topicCounts

        });

    } catch (error) {

        console.error(error);

    }

};
    const loadProfile = async () => {

        try {

            const data =
                await getProfile();

            setProfile(data);

        } catch (error) {

            console.error(error);

            alert(
                "Failed to load profile"
            );
        }
    };

    const handleLogout = () => {

        localStorage.removeItem(
            "token"
        );

        navigate("/");
    };

    const handleProfileImageChange =
        async (event) => {

        const file =
            event.target.files[0];

        if (!file) {

            return;
        }

        try {

            await uploadProfileImage(
                file
            );

            await loadProfile();

            // alert(
            //     "Profile Image Updated"
            // );

        } catch (error) {

            console.error(error);

            alert(
                "Failed To Upload Image"
            );
        }
    };

    if (!stats || !profile) {

        return <h2>Loading...</h2>;
    }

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

                    <span
                        className="navbar-brand fw-bold fs-3"
                    >
                        DSA Tracker
                    </span>

                    <button
                        className="btn btn-warning fw-semibold"
                        onClick={() => setShowLogoutModal(true)}
                    >
                        Logout
                    </button>

                </div>

            </nav>

            {/* Dashboard Section */}

            <section
                className="py-5"
                style={{
                    minHeight: "90vh",
                    background:
                        "linear-gradient(135deg, #1e40af, #0f172a)"
                }}
            >

                <div className="container-fluid px-5">

                    <div
                        className="p-5"
                        style={{
                            background:
                                "rgba(255,255,255,0.1)",
                            backdropFilter:
                                "blur(10px)",
                            borderRadius:
                                "20px",
                            color:
                                "white",
                            boxShadow:
                                "0 8px 32px rgba(0,0,0,0.3)"
                        }}
                    >

                        <div className="row">

                            {/* Profile Section */}

                            <div className="col-md-8">

                                <h2 className="fw-bold mb-4">
                                    Your Profile
                                </h2>

                                <p>
                                    <strong>Name :</strong>
                                    {" "}
                                    {profile.name}
                                </p>

                                <p>
                                    <strong>Email :</strong>
                                    {" "}
                                    {profile.email}
                                </p>

                                <p>
                                    <strong>
                                        Problems Solved :
                                    </strong>
                                    {" "}
                                    {stats.totalProblems}
                                </p>

                                <Link
                                    to="/problems"
                                    className="btn btn-warning mt-3"
                                >
                                    View Problems
                                </Link>

                            </div>

                            {/* Profile Image */}
                            <div className="col-md-4 text-center">

    {
        profile.profileImage ? (

            <img
                src={`http://localhost:8080/uploads/${profile.profileImage}`}
                alt="Profile"
                style={{
                    width: "220px",
                    height: "280px",
                    margin: "auto",
                    border: "2px dashed white",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    background: "rgba(255,255,255,0.08)"
                }}
            />
        ):(
            <div
                style={{
                    width: "220px",
                    height: "280px",
                    margin: "auto",
                    border: "2px dashed white",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    background: "rgba(255,255,255,0.08)"
                }}>
                    No Profile Picture
            </div>
        )
    }

    <div className="mt-3">

        {
            showFileInput && (

                <input
                    type="file"
                    accept="image/*"
                    className="form-control mb-2"
                    onChange={handleProfileImageChange}
                />

            )
        }

        <button
            type="button"
            className="btn btn-link text-warning"
            onClick={() => setShowFileInput(true)}
        >
            {
                profile.profileImage
                    ? "Change Profile Picture"
                    : "Add Profile Picture"
            }
        </button>

    </div>

</div>

                    <div className="row mt-4 justify-content-center">

    <div className="col-md-2 col-4 mb-3">

        <div
            className="card border-0 text-white"
            style={{
                background: "#60a5fa"
            }}
        >
            <div className="card-body text-center p-2">
                <h6 className="mb-1">Easy</h6>
                <h5 className="fw-bold mb-0">
                    {stats.easyProblems}
                </h5>
            </div>
        </div>

    </div>

    <div className="col-md-2 col-4 mb-3">

        <div
            className="card border-0 text-white"
            style={{
                background: "#3b82f6"
            }}
        >
            <div className="card-body text-center p-2">
                <h6 className="mb-1">Medium</h6>
                <h5 className="fw-bold mb-0">
                    {stats.mediumProblems}
                </h5>
            </div>
        </div>

    </div>

    <div className="col-md-2 col-4 mb-3">

        <div
            className="card border-0 text-white"
            style={{
                background: "#0963f3"
            }}
        >
            <div className="card-body text-center p-2">
                <h6 className="mb-1">Hard</h6>
                <h5 className="fw-bold mb-0">
                    {stats.hardProblems}
                </h5>
            </div>
        </div>

    </div>

</div>
                </div>

                <hr className="text-light my-5" />

                <h3 className="text-center mb-4">
                    Topic Wise Problems
                </h3>

                <div className="row justify-content-center">

                    {
                        Object.entries(
                            stats.topicCounts || {}
                        ).map(([topic, count]) => (

                            <div
                                key={topic}
                                className="col-md-2 col-6 mb-3"
                            >

                                <div
                                    className="card text-white"
                                    style={{
                                        background: "#1e3a8a"
                                    }}
                                >

                                    <div className="card-body text-center p-3">

                                        <h6>
                                            {topic}
                                        </h6>

                                        <h5>
                                            {count}
                                        </h5>

                                    </div>

                                </div>

                            </div>

                        ))
                    }

                </div>
                </div>
                </div>

            </section>
            {
    showLogoutModal && (

        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                background:
                    "rgba(0,0,0,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 9999
            }}
        >

            <div
                style={{
                    width: "400px",
                    background:
                        "rgba(255,255,255,0.12)",
                    backdropFilter:
                        "blur(15px)",
                    borderRadius:
                        "20px",
                    padding: "30px",
                    color: "white",
                    textAlign: "center",
                    boxShadow:
                        "0 8px 32px rgba(0,0,0,0.4)"
                }}
            >

                <h4 className="mb-3">
                    Confirm Logout
                </h4>

                <p>
                    Are you sure you want to logout?
                </p>

                <div className="mt-4">

                    <button
                        className="btn btn-warning me-3"
                        onClick={handleLogout}
                    >
                        Yes, Logout
                    </button>

                    <button
                        className="btn btn-outline-light"
                        onClick={() =>
                            setShowLogoutModal(false)
                        }
                    >
                        Cancel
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

export default Dashboard;