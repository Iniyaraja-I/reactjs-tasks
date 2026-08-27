import React from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
    faUser,
    faBriefcase,
    faBell,
    faCalendarAlt,
    faFilePdf,
    faFileExcel,
    faArrowLeft,
    faKey
} from "@fortawesome/free-solid-svg-icons";
import './Dashboard.css';

function AttendanceDashboard() {
    const navigate = useNavigate();

    const downloadCSV = () => {
        const rows = [
            ["Date", "Employee Name", "Employee ID", "Status"],
            ["2025-04-18", "John Doe", "001", "Present"],
            ["2025-04-18", "Jane Smith", "002", "Absent"],
            ["2025-04-18", "Alice", "003", "Present"],
            ["2025-04-18", "Mohammed", "004", "Present"],
            ["2025-04-18", "Aisha Khan", "005", "Absent"],
        ];
        const csvContent = "data:text/csv;charset=utf-8," + rows.map(e => e.join(",")).join("\n");
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "attendance_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <>
            {/* Back Button */}
            <div className="px-4 pt-4">
                <button className="btn btn-outline-secondary" onClick={() => navigate("/")}>
                    <FontAwesomeIcon icon={faArrowLeft} className="me-2" />
                </button>
            </div>

            {/* Top Dashboard Icons */}
            <div className="p-5 body">
                <div className="row mt-4 mb-5">
                    <div className="col-12 col-md-2 mb-4">
                        <div className="card text-center shadow-sm p-4 position-relative">
                            <FontAwesomeIcon icon={faUser} size="2x" />
                            <h5 className="mt-2">Access User</h5>
                            {/* Summary Section */}
                            <div className="mt-3 w-100">
                                <div className="d-flex justify-content-between px-2">
                                    <span className="text-success">Present: 0</span>
                                    <span className="text-danger">Absent: 1758</span>
                                </div>
                                <div className="progress" style={{ height: "8px", backgroundColor: "#e0e0e0" }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: "60%", backgroundColor: "#8f7ec4" }}
                                    ></div>
                                </div>
                                <div className="text-center fw-bold">Total: 1758</div>
                            </div>
                        </div>
                    </div>

                    <div className="col-12 col-md-2 mb-4">
                        <div className="card text-center shadow-sm p-4">
                            <FontAwesomeIcon icon={faBriefcase} size="2x" />
                            <h5 className="mt-2">Employees</h5>
                            {/* Summary Section */}
                            <div className="mt-3 w-100">
                                <div className="d-flex justify-content-between px-2">
                                    <span className="text-success">Present: 10</span>
                                    <span className="text-danger">Absent: 1719</span>
                                </div>
                                <div className="progress" style={{ height: "8px", backgroundColor: "#e0e0e0" }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: "60%", backgroundColor: "#8f7ec4" }}
                                    ></div>
                                </div>
                                <div className="text-center fw-bold">Total: 1729</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-2 mb-4">
                        <div className="card text-center shadow-sm p-4">
                            <FontAwesomeIcon icon={faKey} size="2x" />
                            <h5 className="mt-2">Access Controllers</h5>
                            {/* Summary Section */}
                            <div className="mt-3 w-100">
                                <div className="d-flex justify-content-between px-2">
                                    <span className="text-success">Online: 2</span>
                                    <span className="text-danger">Offline: 3</span>
                                </div>
                                <div className="progress" style={{ height: "8px", backgroundColor: "#e0e0e0" }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: "60%", backgroundColor: "#8f7ec4" }}
                                    ></div>
                                </div>
                                <div className="text-center fw-bold">Total: 5</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-2 mb-4">
                        <div className="card text-center shadow-sm p-4">
                            <FontAwesomeIcon icon={faBell} size="2x" />
                            <h5 className="mt-2">Alarm</h5>
                            {/* Summary Section */}
                            <div className="mt-3 w-100">
                                <div className="d-flex justify-content-between px-2">
                                    <span className="text-success">Today: 12</span>
                                    <span className="text-danger">This Month: 15</span>
                                </div>
                                <div className="progress" style={{ height: "8px", backgroundColor: "#e0e0e0" }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: "60%", backgroundColor: "#8f7ec4" }}
                                    ></div>
                                </div>
                                <div className="text-center fw-bold">Total: 27</div>
                            </div>
                        </div>
                    </div>
                    <div className="col-12 col-md-2 mb-4">
                        <div className="card text-center shadow-sm p-4">
                            <FontAwesomeIcon icon={faCalendarAlt} size="2x" />
                            <h5 className="mt-2">Events</h5>
                            {/* Summary Section */}
                            <div className="mt-3 w-100">
                                <div className="d-flex justify-content-between px-2">
                                    <span className="text-success">Today: 45</span>
                                    <span className="text-danger">This Month: 78</span>
                                </div>
                                <div className="progress" style={{ height: "8px", backgroundColor: "#e0e0e0" }}>
                                    <div
                                        className="progress-bar"
                                        role="progressbar"
                                        style={{ width: "60%", backgroundColor: "#8f7ec4" }}
                                    ></div>
                                </div>
                                <div className="text-center fw-bold">Total: 123</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Static Attendance Table */}
            <div className="table_cont">
                <div className="w-100">
                    <div className="d-flex justify-content-end mb-3 gap-3 px-4">
                        <button className="btn btn-outline-dark" onClick={() => window.print()}>
                            <FontAwesomeIcon icon={faFilePdf} className="me-2" />
                        </button>
                        <button className="btn btn-outline-success" onClick={downloadCSV}>
                            <FontAwesomeIcon icon={faFileExcel} className="me-2" />
                        </button>
                    </div>

                    <div className="table-responsive px-4">
                        <table className="table table-bordered table-striped shadow-sm">
                            <thead className="table-dark text-center">
                                <tr>
                                    <th>Date</th>
                                    <th>Employee Name</th>
                                    <th>Employee ID</th>
                                    <th>Present/Absent</th>
                                </tr>
                            </thead>
                            <tbody className="text-center">
                                <tr>
                                    <td>2025-04-18</td>
                                    <td>John Doe</td>
                                    <td>001</td>
                                    <td className="text-success">Present</td>
                                </tr>
                                <tr>
                                    <td>2025-04-18</td>
                                    <td>Jane Smith</td>
                                    <td>002</td>
                                    <td className="text-danger">Absent</td>
                                </tr>
                                <tr>
                                    <td>2025-04-18</td>
                                    <td>Alice</td>
                                    <td>003</td>
                                    <td className="text-success">Present</td>
                                </tr>
                                <tr>
                                    <td>2025-04-18</td>
                                    <td>Mohammed</td>
                                    <td>004</td>
                                    <td className="text-success">Present</td>
                                </tr>
                                <tr>
                                    <td>2025-04-18</td>
                                    <td>Aisha Khan</td>
                                    <td>005</td>
                                    <td className="text-danger">Absent</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );
}

export default AttendanceDashboard;
