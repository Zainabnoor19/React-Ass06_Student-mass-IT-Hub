import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "../pages/AdminDashboard";
import Home from "../pages/Home";
import Login from "../auth/Login";
import Signup from "../auth/Signup";
import Logout from "../auth/Logout";
import LostFoundForm from "../pages/LostFoundForm";
import LostFoundList from "../pages/LostFoundList";
import ComplaintForm from "../pages/ComplaintForm";
import VolunteerForm from "../pages/VolunteerForm";
import MyVolunteerStatus from "../pages/MyVolunteerStatus";

const Routing = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default Route */}
        <Route path="/" element={<Navigate to="/signup" replace />} />
        
        {/* Auth Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        
        {/* Conditional Pages */}
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/home" element={<Home />} />           {/* Student yahan ayega */}
        
        {/* --- LOST & FOUND ROUTES --- */}
        <Route path="/lost-found-form" element={<LostFoundForm />} />
        <Route path="/lost-found-list" element={<LostFoundList />} />

        {/* --- Complaint Form ROUTES --- */}
        <Route path="/complaint-form" element={<ComplaintForm />} />

        {/* --- Volunteer Form ROUTES --- */}
        <Route path="/volunteer-form" element={<VolunteerForm />} />


        
        {/* Catch-all redirect to Login */}
        <Route path="*" element={<Navigate to="/login" replace />} />

        <Route path="/my-volunteer-status" element={<MyVolunteerStatus />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;