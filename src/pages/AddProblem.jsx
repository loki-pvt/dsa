import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { addProblem } from "../services/problemService";
import topics from "../data/topics";

function AddProblem() {

  const navigate = useNavigate();

  const [formData, setFormData] =
        useState({

    title: "",
    leetcodeUrl: "",
    platform: "",
    difficulty: "",
    topic: "",
    description: "",
    solutionCode: "",
    notes: ""

  });

  const [errors, setErrors] = useState({});

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const validateForm = () => {

    let validationErrors = {};

    if (!formData.title.trim()) {

        validationErrors.title =
            "Title is required";

    } else if (
        formData.title.length < 3
    ) {

        validationErrors.title =
            "Title must be at least 3 characters";
    }

    if (!formData.leetcodeUrl.trim()) {

        validationErrors.leetcodeUrl =
            "LeetCode URL is required";

    } else {

        const urlPattern =
            /^https?:\/\/.+/;

        if (
            !urlPattern.test(
                formData.leetcodeUrl
            )
        ) {

            validationErrors.leetcodeUrl =
                "Enter a valid URL";
        }
    }

    if (!formData.platform.trim()) {

        validationErrors.platform =
            "Platform is required";
    }

    if (!formData.difficulty) {

        validationErrors.difficulty =
            "Select difficulty";
    }

    if (!formData.topic) {

        validationErrors.topic =
            "Select topic";
    }

    if (
        !formData.description.trim()
    ) {

        validationErrors.description =
            "Description is required";

    } else if (
        formData.description.length < 10
    ) {

        validationErrors.description =
            "Minimum 10 characters required";
    }

    if (
        !formData.solutionCode.trim()
    ) {

        validationErrors.solutionCode =
            "Solution code is required";

    } else if (
        formData.solutionCode.length < 10
    ) {

        validationErrors.solutionCode =
            "Minimum 10 characters required";
    }

    setErrors(
        validationErrors
    );

    return (
        Object.keys(
            validationErrors
        ).length === 0
    );
};

  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({ ...formData, [name]: value});
    setErrors("");
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    if (!validateForm()) {

        return;
    }

    try {

      await addProblem(formData);
      setShowSuccessModal(true);

    } catch (error) {

      console.error(error);

      alert(
        "Failed To Save Problem"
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

                <span className="navbar-brand fw-bold fs-3">
                    DSA Tracker
                </span>

                <button
                    className="btn btn-warning"
                    onClick={() => navigate("/problems")}
                >
                    Back
                </button>

            </div>

        </nav>

        {/* Form Section */}

        <section
            className="py-5"
            style={{
                minHeight: "90vh",
                background:
                    "linear-gradient(135deg, #1e40af, #0f172a)"
            }}
        >

            <div className="container">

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

                    <h2 className="fw-bold mb-4 text-center">
                        Add New Problem
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Problem Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    className={`form-control ${
                                        errors.title
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    value={formData.title}
                                    onChange={handleChange}
                                    style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                                />
                                {
                                    errors.title && (

                                        <div className="text-danger mt-1">

                                            {errors.title}

                                        </div>

                                    )
                                }

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    URL
                                </label>

                                <input
                                    type="text"
                                    name="leetcodeUrl"
                                    className={`form-control ${
                                        errors.leetcodeUrl
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    value={formData.leetcodeUrl}
                                    onChange={handleChange}
                                    style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                                />
                                {
                                    errors.leetcodeUrl && ( 

                                        <div className="text-danger mt-1">

                                            {errors.leetcodeUrl}

                                        </div>

                                    )
                                }

                            </div>

                        </div>

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Platform
                                </label>

                                <input
                                    type="text"
                                    name="platform"
                                    className={`form-control ${
                                        errors.platform
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    value={formData.platform}
                                    onChange={handleChange}
                                    style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                                />
                                {
                                    errors.platform && (

                                        <div className="text-danger mt-1">

                                            {errors.platform}

                                        </div>

                                    )
                                }

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Difficulty
                                </label>

                                <select
                                    name="difficulty"
                                    className={`form-control ${
                                        errors.difficulty
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                    value={formData.difficulty}
                                    onChange={handleChange}
                                    style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                                >

                                    <option value=""
                                    style={{ backgroundColor: "#0f172a", color: "#94a3b8" }}>
                                        Select Difficulty
                                    </option>

                                    <option value="Easy"
                                    style={{ backgroundColor: "#0f172a", color: "#94a3b8" }}>
                                        Easy
                                    </option>

                                    <option value="Medium"
                                    style={{ backgroundColor: "#0f172a", color: "#94a3b8" }}>
                                        Medium
                                    </option>

                                    <option value="Hard" style={{ backgroundColor: "#0f172a", color: "#94a3b8" }}>
                                        Hard
                                    </option>

                                </select>
                                {
                                      errors.difficulty && (

                                          <div className="text-danger mt-1">

                                              {errors.difficulty}

                                          </div>

                                      )
                                }

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Topic
                            </label>

                            <select
                                name="topic"
                                className={`form-control ${
                                        errors.topic
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                value={formData.topic}
                                onChange={handleChange}
                                style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                            >
                                {
                                    topics.map(topic => (

                                        <option
                                            key={topic}
                                            value={topic}
                                            style={{ backgroundColor: "#0f172a", color: "#94a3b8" }}
                                        >
                                            {topic}
                                        </option>

                                    ))
                                }

                            </select>

                            {
                                errors.topic && (

                                    <div className="text-danger mt-1">

                                        {errors.topic}

                                    </div>

                                )
                            }

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                rows="4"
                                name="description"
                                className={`form-control ${
                                        errors.description
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                value={formData.description}
                                onChange={handleChange}
                                style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                            />

                            {
                                errors.description && (

                                    <div className="text-danger mt-1">

                                        {errors.description}

                                    </div>

                                )
                            }

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Solution Code
                            </label>

                            <textarea
                                rows="8"
                                name="solutionCode"
                                className={`form-control ${
                                        errors.solutionCode
                                            ? "is-invalid"
                                            : ""
                                    }`}
                                value={formData.solutionCode}
                                onChange={handleChange}
                                style={{
                                        background: "#0f172a",
                                        color: "white"
                                    }}
                            />

                            {
                                errors.solutionCode && (

                                    <div className="text-danger mt-1">

                                        {errors.solutionCode}

                                    </div>

                                )
                            }

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Notes
                            </label>

                            <textarea
                                rows="4"
                                name="notes"
                                className="form-control"
                                value={formData.notes}
                                onChange={handleChange}
                                style={{
                                        background: "rgba(255,255,255,0.08)",
                                        color: "white"
                                    }}
                            />

                        </div>

                        <div className="text-center">

                            <button
                                type="submit"
                                className="btn btn-danger px-5"
                            >
                                Save Problem
                            </button>

                        </div>

                    </form>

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
                    width: "500px",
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
                    Problem Added Successfully
                </h3>

                <p className="mb-4">
                    What would you like to do next?
                </p>

                <button
                    className="btn btn-warning me-3"
                    onClick={() =>
                        navigate("/problems")
                    }
                >
                    Go To Problems
                </button>

                <button
                    className="btn btn-outline-light"
                    onClick={() => {

                        setShowSuccessModal(false);

                        setFormData({
                            title: "",
                            leetcodeUrl: "",
                            platform: "",
                            difficulty: "",
                            topic: "",
                            description: "",
                            solutionCode: "",
                            notes: ""
                        });

                        setErrors({});
                    }}
                >
                    Add Another Problem
                </button>

            </div>

        </div>

    )
}

    </div>
);
}

export default AddProblem;