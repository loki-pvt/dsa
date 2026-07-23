import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    getMyProblems,
    searchProblems,
    getProblemsByDifficulty,
    getProblemsByTopic,
    getSortedProblems,
    getProblemsWithPagination
} from "../services/problemService";

function Problems() {

    const [problems, setProblems] = useState([]);
    const [keyword, setKeyword] = useState("");
    const [difficulty, setDifficulty] = useState("");
    const [topic, setTopic] = useState("");
    const [page, setPage] = useState(0);
    const [size, setSize] = useState(5);
    const [totalPages, setTotalPages] = useState(0);
    const [isFiltered, setIsFiltered] = useState(false);
    const [availableTopics, setAvailableTopics] = useState([]);

    useEffect(() => {

        loadPaginatedProblems();

    }, []);

    const loadProblems = async () => {

    try {

        const data =
            await getMyProblems();

        setProblems(data);

        const uniqueTopics =
            [...new Set(
                data
                    .map(problem => problem.topic)
                    .filter(topic => topic)
            )];

        setAvailableTopics(
            uniqueTopics
        );

    } catch (error) {

        console.error(error);

        alert(
            "Failed to load problems"
        );
    }
};

    const loadPaginatedProblems = async (
        pageNumber = page,
        pageSize = size
    ) => {

        try {

            const response =
                await getProblemsWithPagination(
                    pageNumber,
                    pageSize
                );

            setProblems(
                response.content
            );

            const allProblems =
                await getMyProblems();

            const uniqueTopics =
                [...new Set(
                    allProblems
                        .map(problem => problem.topic)
                        .filter(topic => topic)
                )];

            setAvailableTopics(
                uniqueTopics
            );

            setPage(
                response.number
            );

            setTotalPages(
                response.totalPages
            );
            setIsFiltered(false);

        } catch (error) {

            console.error(error);

            alert(
                "Failed to load problems"
            );
        }
    };

    const previousPage = () => {

        if (page > 0) {

            loadPaginatedProblems(
                page - 1,
                size
            );
        }
    };

    const nextPage = () => {

        if (page < totalPages - 1) {

            loadPaginatedProblems(
                page + 1,
                size
            );
        }
    };

    const changePageSize = (
        event
    ) => {

        const newSize =
            Number(
                event.target.value
            );

        setSize(newSize);

        loadPaginatedProblems(
            0,
            newSize
        );
    };

    const handleSearch = async () => {

        try {

            if (
                keyword.trim() === ""
            ) {

                loadProblems();

                return;
            }

            const data =
                await searchProblems(
                    keyword
                );

            setProblems(data);
            setIsFiltered(true);
            setPage(0);
            setTotalPages(1);

        } catch (error) {

            console.error(error);

            alert(
                "Search Failed"
            );
        }
    };

    const handleDifficultyFilter =
        async (value) => {

        setDifficulty(value);

        if (value === "") {

            loadProblems();

            return;
        }

        try {

            const data =
                await getProblemsByDifficulty(
                    value
                );

            setProblems(data);
            setIsFiltered(true);
            setPage(0);
            setTotalPages(1);

        } catch (error) {

            console.error(error);
        }
    };

    const handleTopicFilter =
        async (value) => {

        setTopic(value);

        if (value === "") {

            loadProblems();

            return;
        }

        try {

            const data =
                await getProblemsByTopic(
                    value
                );

            setProblems(data);
            setIsFiltered(true);
            setPage(0);
            setTotalPages(1);

        } catch (error) {

            console.error(error);
        }
    };

    const handleSort = async (
        direction
    ) => {

        try {

            const response =
                await getSortedProblems(
                    0,
                    10,
                    "title",
                    direction
                );

            setProblems(
                response.content
            );

        } catch (error) {

            console.error(error);
        }
    };

    const handleReset = () => {

        setKeyword("");
        setDifficulty("");
        setTopic("");

        loadPaginatedProblems(
            0,
            size
        );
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

                    <Link
                        to="/dashboard"
                        className="btn btn-warning"
                    >
                        Dashboard
                    </Link>

                </div>

            </nav>

            {/* Main Section */}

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

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <h2 className="fw-bold">
                                My Problems
                            </h2>

                            <Link
                                to="/add-problem"
                                className="btn btn-warning"
                            >
                                Add Problem
                            </Link>

                        </div>

                        {/* Filters */}

                        <div className="row mb-4">

                            <div className="col-md-3 mb-2">

                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Search Problem"
                                    value={keyword}
                                    onChange={(e) =>
                                        setKeyword(
                                            e.target.value
                                        )
                                    }
                                />

                            </div>

                            <div className="col-md-2 mb-2">

                                <select
                                    className="form-select"
                                    value={difficulty}
                                    onChange={(e) =>
                                        handleDifficultyFilter(
                                            e.target.value
                                        )
                                    }
                                >

                                    <option value="">
                                        All Difficulties
                                    </option>

                                    <option value="Easy">
                                        Easy
                                    </option>

                                    <option value="Medium">
                                        Medium
                                    </option>

                                    <option value="Hard">
                                        Hard
                                    </option>

                                </select>

                            </div>

                            <div className="col-md-2 mb-2">

                                <select
                                    className="form-select"
                                    value={topic}
                                    onChange={(e) =>
                                        handleTopicFilter(
                                            e.target.value
                                        )
                                    }
                                >
                                    <option>
                                        Select Topic
                                    </option>

                                    {
                                        availableTopics.map(topic => (

                                            <option
                                                key={topic}
                                                value={topic}
                                            >
                                                {topic}
                                            </option>

                                        ))
                                    }

                                </select>

                            </div>

                            <div className="col-md-2 mb-2">

                                <button
                                    className="btn btn-success w-100"
                                    onClick={handleSearch}
                                >
                                    Search
                                </button>

                            </div>

                            <div className="col-md-2 mb-2">

                                <button
                                    className="btn btn-secondary w-100"
                                    onClick={handleReset}
                                >
                                    Reset
                                </button>

                            </div>

                            <div className="col-md-2 mb-2">

                                <button
                                    className="btn btn-info w-100"
                                    onClick={() =>
                                        handleSort("asc")
                                    }
                                >
                                    A-Z
                                </button>

                            </div>

                            <div className="col-md-2 mb-2">

                                <button
                                    className="btn btn-dark w-100"
                                    onClick={() =>
                                        handleSort("desc")
                                    }
                                >
                                    Z-A
                                </button>

                            </div>

                        </div>

                        {/* Pagination */}
                        {
                            !isFiltered && (

                        <div className="d-flex justify-content-between align-items-center mb-4">

                            <div>

                                <label className="me-2">
                                    Page Size
                                </label>

                                <select
                                    className="form-select d-inline-block"
                                    style={{
                                        width: "100px"
                                    }}
                                    value={size}
                                    onChange={changePageSize}
                                >

                                    <option value="5">
                                        5
                                    </option>

                                    <option value="10">
                                        10
                                    </option>

                                    <option value="20">
                                        20
                                    </option>

                                </select>

                            </div>

                            <div>

                                <button
                                    className="btn btn-warning me-2"
                                    onClick={previousPage}
                                    disabled={ isFiltered || page === 0 }
                                >
                                    Previous
                                </button>

                                <span className="fw-bold">

                                    Page {page + 1}
                                    {" "}
                                    of
                                    {" "}
                                    {totalPages}

                                </span>

                                <button
                                    className="btn btn-warning ms-2"
                                    onClick={nextPage}
                                    disabled={
                                        isFiltered ||
                                        page >= totalPages - 1
                                    }
                                >
                                    Next
                                </button>

                            </div>

                        </div>
                        )}

                        {/* Problem Cards */}

                        <div>

                        {
                            problems.length === 0
                            ? (
                                <div className="text-center">

                                    <h4>
                                        No Problems Found
                                    </h4>

                                </div>
                            )
                            : (
                                problems.map(problem => (

                                    <div
                                        key={problem.id}
                                        className="mb-3"
                                    >

                                        <div
                                            className="card border-0"
                                            style={{
                                                background: "rgba(255,255,255,0.12)",
                                                backdropFilter: "blur(10px)",
                                                borderRadius: "15px",
                                                border: "1px solid rgba(255,255,255,0.15)"
                                            }}
                                        >

                                            <div className="card-body d-flex justify-content-between align-items-center">

                                                <div
                                                    style={{
                                                        width: "80%",
                                                        overflow: "hidden"
                                                    }}
                                                >

                                                    <h5
                                                        className="mb-0 fw-bold text-white"
                                                        style={{
                                                            whiteSpace: "nowrap",
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis"
                                                        }}
                                                    >
                                                        {problem.title}
                                                    </h5>

                                                </div>

                                                <div>

                                                    <Link
                                                        to={`/problems/${problem.id}`}
                                                        className="btn btn-warning btn-sm"
                                                    >
                                                        View
                                                    </Link>

                                                </div>

                                            </div>

                                        </div>

                                    </div>

                                ))
                            )
                        }

                        </div>

                    </div>
                    

                </div>
                

            </section>

        </div>

    );
}

export default Problems;