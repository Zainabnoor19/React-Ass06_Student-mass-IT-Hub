import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminDashboard from "../pages/AdminDashboard";
import Home from "../pages/Home";
import About from "../pages/About"; // Naya About page import kiya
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
        {/* Default Route: Pehle signup par le jaye */}
        <Route path="/" element={<Navigate to="/signup" replace />} />
        
        {/* Auth Routes */}
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/logout" element={<Logout />} />
        
        {/* Main Pages */}
        <Route path="/home" element={<Home />} />
        <Route path="/about" element={<About />} /> {/* About Route Add Ho Gaya */}
        <Route path="/dashboard" element={<AdminDashboard />} />
        
        {/* --- LOST & FOUND ROUTES --- */}
        <Route path="/lost-found-form" element={<LostFoundForm />} />
        <Route path="/lost-found-list" element={<LostFoundList />} />

        {/* --- COMPLAINT ROUTES --- */}
        <Route path="/complaint-form" element={<ComplaintForm />} />

        {/* --- VOLUNTEER ROUTES --- */}
        <Route path="/volunteer-form" element={<VolunteerForm />} />
        <Route path="/my-volunteer-status" element={<MyVolunteerStatus />} />
        
        {/* Catch-all redirect to Login: Agar koi galat URL likhe */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default Routing;