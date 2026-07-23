import { useEffect, useState } from "react";

import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import {
    getProblemDetails,
    deleteProblem
} from "../services/problemService";

import {
    uploadAttachment,
    getAttachments,
    deleteAttachment
} from "../services/attachmentService";

function ProblemDetails() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [problem, setProblem] = useState(null);

    const [attachments, setAttachments] = useState([]);

    const [selectedFile, setSelectedFile] = useState(null);

    const [showDeleteModal, setShowDeleteModal] = useState(false);

    const [showAttachmentDeleteModal, setShowAttachmentDeleteModal] = useState(false);

    const [selectedAttachmentId, setSelectedAttachmentId] = useState(null);

    const [showErrorModal, setShowErrorModal] = useState(false);

    const [errorMessage, setErrorMessage] = useState("");

    const [openedAttachments, setOpenedAttachments] = useState([]);

    const [showUploadSuccessModal, setShowUploadSuccessModal] = useState(false);

    useEffect(() => {

        loadProblem();
        loadAttachments();

    }, []);

    const loadProblem = async () => {

        try {

            const data =
                await getProblemDetails(id);

            setProblem(data);

        } catch (error) {

            console.error(error);

            alert("Failed to load problem");
        }
    };

    const loadAttachments = async () => {

        try {

            const data =
                await getAttachments(id);

            setAttachments(data);

        } catch (error) {

            console.error(error);
        }
    };

    const handleFileChange = (event) => {

        setSelectedFile(
            event.target.files[0]
        );
    };

    const handleUpload = async () => {

        if (!selectedFile) {

            alert("Please select a file");
            return;
        }

        try {

            await uploadAttachment(
                id,
                selectedFile
            );

            setSelectedFile(null);
            loadAttachments();
            setShowUploadSuccessModal(true);

        } 
        catch (error) {

            console.error(error);

            setErrorMessage(
                "Failed To Save Problem"
            );

            setShowErrorModal(true);
        }
    };

    const handleDeleteAttachment =
    async (attachmentId) => {

        try {

            await deleteAttachment(
                attachmentId
            );

            loadAttachments();

        } 
        catch (error) {

            console.error(error);

            setErrorMessage(
                "Failed To Save Problem"
            );

            setShowErrorModal(true);
        }
    };

    const handleDelete = async () => {

        try {

            await deleteProblem(id);

            navigate("/problems");

        } catch (error) {

            console.error(error);

            alert(
                "Failed To Delete Problem"
            );
        }
    };

    const handleViewAttachment = (attachment) => {

        const alreadyOpened = openedAttachments.some(
            item => item.id === attachment.id
        );

        if (alreadyOpened) {

            setOpenedAttachments(
                openedAttachments.filter(
                    item => item.id !== attachment.id
                )
            );

        } else {

            setOpenedAttachments([
                ...openedAttachments,
                attachment
            ]);

        }
    };

    if (!problem) {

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

                <span className="navbar-brand fw-bold fs-3">
                    DSA Tracker
                </span>

                <Link
                    to="/problems"
                    className="btn btn-warning"
                >
                    Back
                </Link>

            </div>

        </nav>

        {/* Main Content */}

        <section
            className="py-5"
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #1e40af, #0f172a)"
            }}
        >

            <div className="container-fluid px-5">

                <div
                    className="p-4"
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

                    {/* Title + Actions */}

                    <div className="d-flex justify-content-between align-items-center mb-4">

                        <h2 className="fw-bold mb-0">
                            {problem.title}
                        </h2>

                        <div>

                            <Link
                                to={`/problems/edit/${id}`}
                                className="btn btn-warning me-2"
                            >
                                Edit
                            </Link>

                            <button
                                className="btn btn-danger"
                                onClick={() =>
                                    setShowDeleteModal(true)
                                }
                            >
                                Delete
                            </button>

                        </div>

                    </div>

                    {/* Problem + Code */}

                    <div className="row">

                        {/* Left Side */}

                        <div className="col-lg-5 mb-4">

                            <div
                                className="h-100 p-4"
                                style={{
                                    background:
                                        "rgba(255,255,255,0.08)",
                                    borderRadius:
                                        "15px"
                                }}
                            >

                                <div className="d-flex flex-wrap gap-3 mb-4">

                                        <span className="badge bg-secondary p-2">
                                            {problem.difficulty}
                                        </span>

                                        <span className="badge bg-secondary p-2">
                                            {problem.topic}
                                        </span>

                                        <span className="badge bg-secondary p-2">
                                            {problem.platform}
                                        </span>

                                        <span className="badge bg-secondary p-2">
                                            {problem.solvedDate}
                                        </span>
                                        <a
                                            href={problem.leetcodeUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="badge bg-warning text-dark text-decoration-none p-2"
                                        >
                                            Open Problem
                                        </a>

                                    </div>

                                    <hr className="text-light" />
                                <h5 className="mb-3">
                                    Description
                                </h5>

                                <div
                                    style={{
                                        background: "rgba(255,255,255,0.05)",
                                        borderRadius: "10px",
                                        padding: "15px",
                                        height: "500px",
                                        textAlign: "left",
                                        overflowY: "auto",
                                        whiteSpace: "pre-wrap"
                                    }}
                                >
                                    {problem.description}
                                </div>

                            </div>

                        </div>

                        {/* Right Side */}

                        <div className="col-lg-7 mb-4">

                            <div
                                className="h-100 p-4"
                                style={{
                                    background:
                                        "rgba(255,255,255,0.08)",
                                    borderRadius:
                                        "15px"
                                }}
                            >

                                <h4 className="mb-3">
                                    Solution Code
                                </h4>

                                <pre
                                    style={{
                                        color: "#f8fafc",
                                        background: "#0f172a",
                                        padding: "20px",
                                        borderRadius: "10px",
                                        whiteSpace: "pre-wrap",
                                        textAlign: "left",
                                        height: "500px",
                                        overflowY: "auto",
                                        overflowX: "auto"
                                    }}
                                >
                                    {problem.solutionCode}
                                </pre>

                            </div>

                        </div>

                    </div>

                    {/* Notes */}

                    <div
                        className="p-4 mt-4"
                        style={{
                            background:
                                "rgba(255,255,255,0.08)",
                            borderRadius:
                                "15px"
                        }}
                    >

                        <h4 className="mb-3">
                            Notes
                        </h4>

                        <div
                            style={{
                                background: "rgba(255,255,255,0.05)",
                                borderRadius: "10px",
                                padding: "15px",
                                height: "250px",
                                overflowY: "auto",
                                whiteSpace: "pre-wrap",
                                textAlign: "left"
                            }}
                        >
                            {
                                problem.notes
                                    ? problem.notes
                                    : "No Notes Available"
                            }
                        </div>

                    </div>

                    {/* Attachments */}

                    <div
                        className="p-4 mt-4"
                        style={{
                            background:
                                "rgba(255,255,255,0.08)",
                            borderRadius:
                                "15px"
                        }}
                    >

                        <h4 className="mb-4">
                            Attachments
                        </h4>

                        <div className="row mb-4">

                            <div className="col-md-9">

                                <input
                                    type="file"
                                    className="form-control"
                                    onChange={handleFileChange}
                                    style={{
                                        background:
                                            "rgba(255,255,255,0.08)",
                                        color:
                                            "white",
                                        border:
                                            "1px solid rgba(255,255,255,0.2)"
                                    }}
                                />

                            </div>

                            <div className="col-md-3">

                                <button
                                    className="btn btn-warning w-100"
                                    onClick={handleUpload}
                                >
                                    Upload
                                </button>

                            </div>

                        </div>

                        {
                            attachments.length > 0
                            ? attachments.map(
                                attachment => (

                                <div
                                    key={attachment.id}
                                    className="mb-3"
                                >

                                    <div
                                        className="d-flex justify-content-between align-items-center p-3"
                                        style={{
                                            background:
                                                "rgba(255,255,255,0.05)",
                                            borderRadius:
                                                "10px"
                                        }}
                                    >

                                        <span>
                                            {attachment.fileName}
                                        </span>

                                        <div>

                                            <button
                                                className={`btn btn-sm me-2 ${
                                                    openedAttachments.some(
                                                        item => item.id === attachment.id
                                                    )
                                                        ? "btn-warning"
                                                        : "btn-info"
                                                }`}
                                                onClick={() =>
                                                    handleViewAttachment(
                                                        attachment
                                                    )
                                                }
                                            >
                                                {
                                                    openedAttachments.some(
                                                        item => item.id === attachment.id
                                                    )
                                                        ? "Close"
                                                        : "View"
                                                }
                                            </button>

                                           <a
                                                href={`http://localhost:8080/api/attachments/download/${attachment.id}`}
                                                className="btn btn-success btn-sm me-2"
                                            >
                                                Download
                                            </a>

                                            <button
                                                className="btn btn-danger btn-sm"
                                                onClick={() => {

                                                    setSelectedAttachmentId(
                                                        attachment.id
                                                    );

                                                    setShowAttachmentDeleteModal(
                                                        true
                                                    );

                                                }}
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>
                                    {
                                        openedAttachments.some(
                                            item => item.id === attachment.id
                                        ) && (

                                            <div
                                                className="mt-3 p-4"
                                                style={{
                                                    background: "rgba(255,255,255,0.05)",
                                                    borderRadius: "15px"
                                                }}
                                            >

                                                <h5 className="mb-3">
                                                    Attachment Preview
                                                </h5>

                                                <div
                                                    className="text-center"
                                                    style={{
                                                        minHeight: "400px"
                                                    }}
                                                >
                                                    <img
                                                        src={`http://localhost:8080/api/attachments/view/${attachment.id}`}
                                                        alt="Attachment"
                                                        style={{
                                                            maxWidth: "100%",
                                                            maxHeight: "500px",
                                                            borderRadius: "10px"
                                                        }}
                                                    />

                                                </div>

                                            </div>

                                        )
                                    }

                                </div>
                                
                                

                            ))
                            : (
                                <p>
                                    No Attachments Found
                                </p>
                            )
                        }

                    </div>
                    

                </div>
                

            </div>

        </section>
        {
    showDeleteModal && (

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
                    backdropFilter: "blur(15px)",
                    borderRadius: "20px",
                    padding: "30px",
                    color: "white",
                    textAlign: "center"
                }}
            >

                <h3 className="mb-3">
                    Delete Problem
                </h3>

                <p>
                    Are you sure you want to delete this problem?
                </p>

                <button
                    className="btn btn-danger me-3"
                    onClick={handleDelete}
                >
                    Delete
                </button>

                <button
                    className="btn btn-outline-light"
                    onClick={() =>
                        setShowDeleteModal(false)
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
                    backdropFilter:
                        "blur(15px)",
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

{
    showUploadSuccessModal && (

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
                    textAlign: "center"
                }}
            >

                <h3 className="mb-3 text-success">
                    Success
                </h3>

                <p className="mb-4">
                    Attachment uploaded successfully.
                </p>

                <button
                    className="btn btn-warning"
                    onClick={() =>
                        setShowUploadSuccessModal(false)
                    }
                >
                    OK
                </button>

            </div>

        </div>

    )
}

{
    showAttachmentDeleteModal && (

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
                    backdropFilter: "blur(15px)",
                    borderRadius: "20px",
                    padding: "30px",
                    color: "white",
                    textAlign: "center"
                }}
            >

                <h3 className="mb-3">
                    Delete Attachment
                </h3>

                <p>
                    Are you sure you want to delete this attachment?
                </p>

                <button
                    className="btn btn-danger me-3"
                    onClick={async () => {

                        await handleDeleteAttachment(
                            selectedAttachmentId
                        );

                        setShowAttachmentDeleteModal(
                            false
                        );

                    }}
                >
                    Delete
                </button>

                <button
                    className="btn btn-outline-light"
                    onClick={() =>
                        setShowAttachmentDeleteModal(
                            false
                        )
                    }
                >
                    Cancel
                </button>

            </div>

        </div>

    )
}

    </div>

);
}

export default ProblemDetails;