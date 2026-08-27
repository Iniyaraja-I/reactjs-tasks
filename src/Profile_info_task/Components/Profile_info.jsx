import { useState, useRef } from "react";
import '../Styles/Profile_info.css';
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import UserDetails from "./UserDetails.jsx";

function Profile_info() {
    const [errors, setErrors] = useState({});
    const [preview, setPreview] = useState(null);
    const [showDetails, setShowDetails] = useState(false); // toggle state
    const [userList, setUserList] = useState([]);
    const fileInputRef = useRef();

    const [formData, setFormData] = useState({
        name: "",
        dept: "",
        empNo: "",
        mobile: "",
        email: "",
        date: null,
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        if ((name === "empNo" || name === "mobile") && !/^\d*$/.test(value)) return;
        setFormData({ ...formData, [name]: value });
    };

    const handleDateChange = (date) => setFormData({ ...formData, date });

    const validate = () => {
        const { name, dept, empNo, mobile, email, date } = formData;
        const newErrors = {};

        if (!preview) {
            newErrors.image = true;
            toast.error("Please select image.");
        }

        if (!name) newErrors.name = true;
        if (!dept) newErrors.dept = true;
        if (!empNo) newErrors.empNo = true;
        if (!mobile) newErrors.mobile = true;
        if (!email) newErrors.email = true;
        if (!date) newErrors.date = true;

        const isMobileValid = /^\d{10}$/.test(mobile);
        const isEmailValid = /^\S+@\S+\.\S+$/.test(email);

        if ((mobile && !isMobileValid) || (email && !isEmailValid)) {
            toast.error("Please enter the valid details.");
            if (!isMobileValid) newErrors.mobile = true;
            if (!isEmailValid) newErrors.email = true;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (validate()) {
            toast.success("Submitted successfully!");
            // Generate a unique id 
            const newUser = { ...formData, image: preview, id: Date.now() };
            setUserList([...userList, newUser]);

            // Clear the form data and preview after submission
            setFormData({
                name: "",
                dept: "",
                empNo: "",
                mobile: "",
                email: "",
                date: null,
            });
            setPreview(null); 
        }
    };

    const triggerFileInput = () => fileInputRef.current.click();

    const handleImage = (e) => {
        const file = e.target.files[0];
        if (file && file.type.startsWith("image/")) {
            setPreview(URL.createObjectURL(file));
        } else {
            setPreview(null);
        }
    };

    const handleViewDetails = () => {
        setShowDetails(true);
    };

    const handleGoBack = () => {
        setFormData({
            name: "",
            dept: "",
            empNo: "",
            mobile: "",
            email: "",
            date: null,
        });
        setPreview(null);
        setShowDetails(false);
    };

    if (showDetails) {
        return <UserDetails userList={userList} clearData={handleGoBack} />;
    }

    return (
        <>
            <ToastContainer />
            <div className='header'>Add Employee Information Using ReactJs</div>
            <div className='container'>
                <div className="img_cont">
                    {!preview && (
                        <div className="select_image_text" onClick={triggerFileInput}>
                            Click to Select an Image
                        </div>
                    )}
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImage}
                        ref={fileInputRef}
                        style={{ display: "none" }}
                    />
                    {preview && <img src={preview} alt="Preview" />}
                </div>

                <div className="form_cont">
                    <form onSubmit={handleSubmit} className="form">
                        <div className='fields'>
                            <label>Name: </label>
                            <input
                                type="text"
                                name="name"
                                className={`input ${errors.name ? 'error-border' : ''}`}
                                placeholder="Enter Your Name"
                                value={formData.name}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>
                        <div className='fields'>
                            <label>Department Name: </label>
                            <input
                                type="text"
                                name="dept"
                                className={`input ${errors.dept ? 'error-border' : ''}`}
                                placeholder="Enter Your Department Name"
                                value={formData.dept}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>
                        <div className='fields'>
                            <label>Employee Number: </label>
                            <input
                                type="text"
                                name="empNo"
                                className={`input ${errors.empNo ? 'error-border' : ''}`}
                                placeholder="Enter Employee Number"
                                value={formData.empNo}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>
                        <div className='fields'>
                            <label>Mobile Number: </label>
                            <input
                                type="text"
                                name="mobile"
                                className={`input ${errors.mobile ? 'error-border' : ''}`}
                                placeholder="Enter Your Mobile"
                                value={formData.mobile}
                                onChange={handleChange}
                                autoComplete="off"
                            />
                        </div>
                        <div className='fields'>
                            <label>Email Address: </label>
                            <input
                                type="text"
                                name="email"
                                className={`input ${errors.email ? 'error-border' : ''}`}
                                placeholder="Enter Your Email"
                                value={formData.email}
                                onChange={handleChange}
                                  autoComplete="off"
                            />
                        </div>
                        <div className='fields'>
                            <label>Date: </label>
                            <div className='date_field'>
                                <DatePicker
                                    selected={formData.date}
                                    onChange={handleDateChange}
                                    placeholderText="Select Date"
                                    className={`datepicker input ${errors.date ? 'error-border' : ''}`}
                                    dateFormat="yyyy-MM-dd"
                                />
                            </div>
                        </div>
                        <div className='fields'>
                            <button type="submit">Update</button>
                        </div>
                    </form>
                </div>
                <div className='view'>
                    <button className='view_btn' onClick={handleViewDetails}>
                        View Details
                    </button>
                </div>
            </div>
        </>
    );
}

export default Profile_info;
