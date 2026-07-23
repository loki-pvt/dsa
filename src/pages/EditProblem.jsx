import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  getProblemDetails,
  updateProblem
} from "../services/problemService";
import topics from "../data/topics";

function EditProblem() {

  const { id } = useParams();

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

    const [showErrorModal, setShowErrorModal] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");

    const [showUpdateModal, setShowUpdateModal] = useState(false);

  useEffect(() => {
    loadProblem();
  }, []);

  const loadProblem = async () => {

    try {

      const data =
        await getProblemDetails(id);

      setFormData({
        title: data.title || "",
        leetcodeUrl: data.leetcodeUrl || "",
        platform: data.platform || "",
        difficulty: data.difficulty || "",
        topic: data.topic || "",
        description: data.description || "",
        solutionCode: data.solutionCode || "",
        notes: data.notes || ""
      });

    } catch (error) {

      console.error(error);

      alert("Failed to load problem");
    }
  };

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {

    try {

        await updateProblem(
            id,
            formData
        );

        navigate(`/problems/${id}`);

    } catch (error) {

        console.error(error);

        setErrorMessage(
            "Failed To Update Problem"
        );

        setShowErrorModal(true);
    }
};

  return (

    <div>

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
                    onClick={() =>
                        navigate(`/problems/${id}`)
                    }
                >
                    Back
                </button>

            </div>
        </nav>

        <section
            className="py-5"
            style={{
                minHeight: "100vh",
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

                    <h2 className="fw-bold text-center mb-4">
                        Edit Problem
                    </h2>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            setShowUpdateModal(true);
                        }}
                    >

                        <div className="row">

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Problem Title
                                </label>

                                <input
                                    type="text"
                                    name="title"
                                    value={formData.title}
                                    onChange={handleChange}
                                    className="form-control"
                                    style={{
                                        background:
                                            "rgba(255,255,255,0.08)",
                                        border:
                                            "1px solid rgba(255,255,255,0.2)",
                                        color:
                                            "white"
                                    }}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    LeetCode URL
                                </label>

                                <input
                                    type="text"
                                    name="leetcodeUrl"
                                    value={formData.leetcodeUrl}
                                    onChange={handleChange}
                                    className="form-control"
                                    style={{
                                        background:
                                            "rgba(255,255,255,0.08)",
                                        border:
                                            "1px solid rgba(255,255,255,0.2)",
                                        color:
                                            "white"
                                    }}
                                />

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
                                    value={formData.platform}
                                    onChange={handleChange}
                                    className="form-control"
                                    style={{
                                        background:
                                            "rgba(255,255,255,0.08)",
                                        border:
                                            "1px solid rgba(255,255,255,0.2)",
                                        color:
                                            "white"
                                    }}
                                />

                            </div>

                            <div className="col-md-6 mb-3">

                                <label className="form-label">
                                    Difficulty
                                </label>

                                <select
                                    name="difficulty"
                                    value={formData.difficulty}
                                    onChange={handleChange}
                                    className="form-select"
                                    style={{
                                        background:
                                            "rgba(255,255,255,0.08)",
                                        border:
                                            "1px solid rgba(255,255,255,0.2)",
                                        color:
                                            "white"
                                    }}
                                >
                                    <option value="" style={{ color: "black" }}>
                                        Select Difficulty
                                    </option>

                                    <option value="Easy" style={{ color: "black" }}>
                                        Easy
                                    </option>

                                    <option value="Medium" style={{ color: "black" }}>
                                        Medium
                                    </option>

                                    <option value="Hard" style={{ color: "black" }}>
                                        Hard
                                    </option>

                                </select>

                            </div>

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Topic
                            </label>

                            <select
                                name="topic"
                                value={formData.topic}
                                onChange={handleChange}
                                className="form-select"
                                style={{
                                    background:
                                        "rgba(255,255,255,0.08)",
                                    border:
                                        "1px solid rgba(255,255,255,0.2)",
                                    color:
                                        "white"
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

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Description
                            </label>

                            <textarea
                                rows="5"
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                className="form-control"
                                style={{
                                    background:
                                        "rgba(255,255,255,0.08)",
                                    border:
                                        "1px solid rgba(255,255,255,0.2)",
                                    color:
                                        "white"
                                }}
                            />

                        </div>

                        <div className="mb-3">

                            <label className="form-label">
                                Solution Code
                            </label>

                            <textarea
                                rows="10"
                                name="solutionCode"
                                value={formData.solutionCode}
                                onChange={handleChange}
                                className="form-control"
                                style={{
                                    background:
                                        "#0f172a",
                                    border:
                                        "1px solid rgba(255,255,255,0.2)",
                                    color:
                                        "#f8fafc",
                                    fontFamily:
                                        "monospace"
                                }}
                            />

                        </div>

                        <div className="mb-4">

                            <label className="form-label">
                                Notes
                            </label>

                            <textarea
                                rows="4"
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                className="form-control"
                                style={{
                                    background:
                                        "rgba(255,255,255,0.08)",
                                    border:
                                        "1px solid rgba(255,255,255,0.2)",
                                    color:
                                        "white"
                                }}
                            />

                        </div>

                        <div className="text-center">

                            <button
                                type="submit"
                                className="btn btn-warning px-5"
                            >
                                Update Problem
                            </button>

                        </div>

                    </form>

                </div>

            </div>

        </section>
        {
    showUpdateModal && (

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
                    backdropFilter: "blur(15px)",
                    borderRadius: "20px",
                    padding: "30px",
                    color: "white",
                    textAlign: "center"
                }}
            >

                <h3 className="mb-3">
                    Update Problem
                </h3>

                <p className="mb-4">
                    Are you sure you want to update this problem?
                </p>

                <button
                    className="btn btn-warning me-3"
                    onClick={async () => {

                        setShowUpdateModal(false);

                        await handleSubmit();
                    }}
                >
                    Update
                </button>

                <button
                    className="btn btn-outline-light"
                    onClick={() =>
                        setShowUpdateModal(false)
                    }
                >
                    Cancel
                </button>

            </div>

        </div>

    )
}

    {
    showErrorModal && (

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
                    backdropFilter: "blur(15px)",
                    borderRadius: "20px",
                    padding: "30px",
                    color: "white",
                    textAlign: "center"
                }}
            >

                <h3 className="mb-3 text-danger">
                    Failed
                </h3>

                <p className="mb-4">
                    {errorMessage}
                </p>

                <button
                    className="btn btn-warning"
                    onClick={() =>
                        setShowErrorModal(false)
                    }
                >
                    Try Again
                </button>

            </div>

        </div>

    )
}

    </div>

);
}

export default EditProblem;