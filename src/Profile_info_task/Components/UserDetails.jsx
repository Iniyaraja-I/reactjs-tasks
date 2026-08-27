import React from "react";
import "../Styles/UserDetails.css";
import { FaTimes } from "react-icons/fa";

function UserDetails({ userList, clearData }) {
    return (
        <div className="view_container">
            <div className="table_view">
                <div className='header'>
                    Submitted Details
                </div>
                <div className='close_icon'>
                    <FaTimes className="close_icon" onClick={clearData} title="Close" />
                </div>
                <table className="horizontal-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Department Name</th>
                            <th>Employee Number</th>
                            <th>Mobile Number</th>
                            <th>Email Address</th>
                            <th>Date</th>
                            <th>Image</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userList.length > 0 ? (
                            userList.map((user) => (
                                <tr key={user.id}>
                                    <td>{user.name}</td>
                                    <td>{user.dept}</td>
                                    <td>{user.empNo}</td>
                                    <td>{user.mobile}</td>
                                    <td>{user.email}</td>
                                    <td>{user.date ? user.date.toLocaleDateString() : ''}</td>
                                    <td>
                                        {user.image ? (
                                            <img src={user.image} alt="User" className="table-image" />
                                        ) : (
                                            "No image"
                                        )}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="no-record">No record found</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default UserDetails;
