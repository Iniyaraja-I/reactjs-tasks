import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import LoginCard from './Emp_Attendance_Dashboard.jsx';
import AttendanceDashboard from './AttendanceDashboard.jsx';
createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LoginCard />} />
                <Route path="/dashboard" element={<AttendanceDashboard />} />
            </Routes>
        </BrowserRouter>
    </StrictMode>
);
