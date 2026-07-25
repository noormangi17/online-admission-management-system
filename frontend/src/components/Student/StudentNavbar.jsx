import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import NotificationDropdown from "./NotificationDropdown";
import AuthGateModal from "../common/AuthGateModal";
import { FaUniversity, FaUser, FaFileAlt, FaSignOutAlt, FaPlusCircle, FaChevronDown, FaBars, FaTimes } from "react-icons/fa";

export default function StudentNavbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleApplyClick = () => {
    if (isAuthenticated) {
      navigate("/student/apply");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <>
      <nav className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">

            {/* Institutional Brand Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-xl shadow-md group-hover:scale-105 transition">
                <FaUniversity />
              </div>
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-blue-400 block">
                  Admission Management System
                </span>
                <span className="text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-blue-300 transition">
                  AMS Portal
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center gap-8 font-semibold text-sm">
              <Link to="/" className="hover:text-blue-400 transition">
                Home
              </Link>
              <a href="#notifications" className="hover:text-blue-400 transition">
                Announcements
              </a>
              <a href="#features" className="hover:text-blue-400 transition">
                Programs & Eligibility
              </a>
              <a href="#contact" className="hover:text-blue-400 transition">
                Help & Contact
              </a>
            </div>

            {/* Right Action Bar */}
            <div className="hidden md:flex items-center gap-4">
              {/* Apply Now Auth Gate Button */}
              <button
                onClick={handleApplyClick}
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 px-5 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer shadow-md hover:shadow-lg"
              >
                <FaPlusCircle className="text-sm" /> Apply Now
              </button>

              {/* Notifications Dropdown */}
              {isAuthenticated && <NotificationDropdown darkBg={true} />}

              {/* Auth Controls / User Profile Dropdown */}
              {isAuthenticated ? (
                <div className="relative">
                  <button
                    onClick={() => setIsProfileMenuOpen((prev) => !prev)}
                    className="flex items-center gap-2.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 rounded-xl text-sm font-semibold transition cursor-pointer"
                  >
                    <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold uppercase">
                      {user.name ? user.name.charAt(0) : "S"}
                    </div>
                    <span className="max-w-[120px] truncate">{user.name}</span>
                    <FaChevronDown className="text-xs text-slate-400" />
                  </button>

                  {/* Dropdown Menu */}
                  {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl border border-slate-100 py-2 text-slate-800 text-sm z-50 animate-fadeIn">
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <p className="font-bold text-slate-900 truncate">{user.name}</p>
                        <p className="text-xs text-slate-500 truncate">{user.email}</p>
                      </div>

                      <Link
                        to="/student"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-50 font-medium transition"
                      >
                        <FaUniversity className="text-blue-600" /> Student Dashboard
                      </Link>

                      <Link
                        to="/student/profile"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-50 font-medium transition"
                      >
                        <FaUser className="text-blue-600" /> My Profile
                      </Link>

                      <Link
                        to="/student/applications"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-4 py-2.5 hover:bg-slate-50 font-medium transition"
                      >
                        <FaFileAlt className="text-blue-600" /> My Applications
                      </Link>

                      <div className="border-t border-slate-100 mt-1 pt-1">
                        <button
                          onClick={() => {
                            setIsProfileMenuOpen(false);
                            logout();
                            navigate("/login", { replace: true });
                          }}
                          className="w-full text-left flex items-center gap-2.5 px-4 py-2.5 hover:bg-red-50 text-red-600 font-semibold transition cursor-pointer"
                        >
                          <FaSignOutAlt /> Log Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-3 text-sm">
                  <Link
                    to="/login"
                    className="text-white hover:text-blue-300 font-bold px-3 py-2 transition"
                  >
                    Log In
                  </Link>
                  <Link
                    to="/register"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-4 py-2.5 rounded-xl shadow-sm transition"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex md:hidden items-center gap-3">
              <button
                onClick={handleApplyClick}
                className="bg-yellow-400 text-slate-950 px-3 py-1.5 rounded-lg font-bold text-xs"
              >
                Apply
              </button>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-white text-xl p-2"
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-6 py-4 space-y-3 font-semibold text-sm">
            <Link to="/" className="block py-1 hover:text-blue-400">Home</Link>
            <a href="#notifications" className="block py-1 hover:text-blue-400">Announcements</a>
            <a href="#features" className="block py-1 hover:text-blue-400">Programs</a>
            <a href="#contact" className="block py-1 hover:text-blue-400">Contact</a>
            
            {isAuthenticated ? (
              <div className="pt-3 border-t border-slate-800 space-y-2">
                <Link to="/student/profile" className="block py-1 text-blue-400 font-bold">My Profile</Link>
                <Link to="/student/applications" className="block py-1 text-blue-400 font-bold">My Applications</Link>
                <button
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    logout();
                    navigate("/login", { replace: true });
                  }}
                  className="block w-full text-left py-1 text-red-400 font-bold"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-3 border-t border-slate-800 flex gap-3">
                <Link to="/login" className="flex-1 bg-slate-800 text-center py-2 rounded-lg">Login</Link>
                <Link to="/register" className="flex-1 bg-blue-600 text-center py-2 rounded-lg">Register</Link>
              </div>
            )}
          </div>
        )}
      </nav>

      {/* AUTH GATE MODAL */}
      <AuthGateModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        targetPath="/student/apply"
      />
    </>
  );
}