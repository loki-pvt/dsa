import { Link } from "react-router-dom";

function Home() {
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
                            to="/login"
                            className="btn btn-outline-light me-2"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="btn btn-warning fw-semibold"
                        >
                            Get Started
                        </Link>
                    </div>

                </div>
            </nav>

            {/* Hero Section */}
            <section
                className="text-white text-center d-flex align-items-center"
                style={{
                    minHeight: "90vh",
                    background:
                        "linear-gradient(135deg, #1e40af, #0f172a)"
                }}
            >
                <div className="container-fluid px-5">

                    <h1
                        className="display-3 fw-bold mb-4"
                    >
                        Track Your DSA Journey
                    </h1>

                    <p
                        className="lead mb-4"
                        style={{
                            maxWidth: "700px",
                            margin: "auto"
                        }}
                    >
                        Organize coding problems, upload
                        solutions, save notes, manage
                        attachments and monitor your
                        progress in one powerful platform.
                    </p>

                    <Link
                        to="/register"
                        className="btn btn-warning btn-lg me-3"
                    >
                        Start Tracking
                    </Link>

                    <Link
                        to="/login"
                        className="btn btn-outline-light btn-lg"
                    >
                        Login
                    </Link>

                </div>
            </section>

            {/* About Section */}
            <section className="py-5 bg-light">
                <div className="container-fluid px-5">

                    <div className="text-center mb-5">
                        <h2 className="fw-bold">
                            Why DSA Tracker?
                        </h2>

                        <p className="text-muted">
                            Everything you need to manage
                            your coding preparation.
                        </p>
                    </div>

                    <div className="row">

                        <div className="col-md-4 mb-4">
                            <div className="card border-0 shadow h-100">
                                <div className="card-body text-center">

                                    <h4 className="mb-3">
                                        Smart Tracking
                                    </h4>

                                    <p>
                                        Maintain a structured
                                        record of solved coding
                                        problems from multiple
                                        platforms.
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="card border-0 shadow h-100">
                                <div className="card-body text-center">

                                    <h4 className="mb-3">
                                        Attach Resources
                                    </h4>

                                    <p>
                                        Upload PDFs, Images,
                                        Videos, Audio files and
                                        reference materials.
                                    </p>

                                </div>
                            </div>
                        </div>

                        <div className="col-md-4 mb-4">
                            <div className="card border-0 shadow h-100">
                                <div className="card-body text-center">

                                    <h4 className="mb-3">
                                        Progress Insights
                                    </h4>

                                    <p>
                                        Analyze your growth and
                                        identify weak topics
                                        through reports.
                                    </p>

                                </div>
                            </div>
                        </div>

                    </div>

                </div>
            </section>

            {/* Features */}
            <section className="container-fluid px-5 py-5">

                <h2 className="text-center fw-bold mb-5">
                    Features
                </h2>

                <div className="row g-4">

                    <div className="col-md-3">
                        <div
                            className="card h-100 shadow-sm text-center border-0"
                        >
                            <div className="card-body">
                                <h5 className="fw-bold">
                                    Problem Tracking
                                </h5>

                                <p>
                                    Store all solved DSA
                                    problems efficiently.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div
                            className="card h-100 shadow-sm text-center border-0"
                        >
                            <div className="card-body">
                                <h5 className="fw-bold">
                                    Notes & Solutions
                                </h5>

                                <p>
                                    Save approaches,
                                    observations and
                                    optimized solutions.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div
                            className="card h-100 shadow-sm text-center border-0"
                        >
                            <div className="card-body">
                                <h5 className="fw-bold">
                                    Attachments
                                </h5>

                                <p>
                                    Access images, PDFs,
                                    videos and audio files
                                    anytime.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div
                            className="card h-100 shadow-sm text-center border-0"
                        >
                            <div className="card-body">
                                <h5 className="fw-bold">
                                    Search & Filter
                                </h5>

                                <p>
                                    Quickly locate problems
                                    using advanced search.
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </section>

            {/* CTA Section */}
            <section
                className="text-center py-5 text-white"
                style={{
                    background:
                        "linear-gradient(135deg,#1e3a8a,#0f172a)"
                }}
            >
                <div className="container-fluid px-5">

                    <h2 className="fw-bold mb-3">
                        Ready to Master DSA?
                    </h2>

                    <p className="mb-4">
                        Join today and organize your coding
                        preparation professionally.
                    </p>

                    <Link
                        to="/register"
                        className="btn btn-warning btn-lg"
                    >
                        Create Account
                    </Link>

                </div>
            </section>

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

                <p className="mb-0 text-secondary">
                    Organize. Learn. Grow.
                </p>

                <small className="text-secondary">
                    © 2026 All Rights Reserved
                </small>
            </footer>

        </div>
    );
}

export default Home;