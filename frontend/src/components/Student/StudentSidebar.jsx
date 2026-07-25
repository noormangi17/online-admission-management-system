import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { FaUser, FaPlusCircle, FaFileAlt, FaCog, FaSignOutAlt, FaUniversity } from "react-icons/fa";

export default function Sidebar() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3.5 text-sm font-semibold transition border-l-4 ${
      isActive
        ? "bg-blue-600/10 text-blue-600 border-blue-600 font-extrabold"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-transparent"
    }`;

  return (
    <aside className="w-64 bg-white border-r border-slate-200/80 min-h-screen flex flex-col justify-between shrink-0 shadow-xs">
      <div>
        {/* Top Header Logo */}
        <div className="p-6 border-b border-slate-100 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
            <FaUniversity />
          </div>
          <div>
            <h1 className="text-base font-extrabold text-slate-900 tracking-tight leading-none">
              AMS Portal
            </h1>
            <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-widest block mt-0.5">
              Student Desk
            </span>
          </div>
        </div>

        {/* User Quick Info */}
        <div className="px-6 py-4 bg-slate-50/70 border-b border-slate-100 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-slate-900 text-white flex items-center justify-center font-bold text-xs uppercase">
            {user?.name ? user.name.charAt(0) : "S"}
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-800 truncate">{user?.name || "Student"}</p>
            <p className="text-[10px] text-slate-500 truncate">{user?.email || "Applicant Account"}</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="mt-4 flex flex-col space-y-1">
          <NavLink to="/student" end className={navLinkClass}>
            <FaUniversity className="text-base" /> Overview
          </NavLink>
          <NavLink to="/student/profile" className={navLinkClass}>
            <FaUser className="text-base" /> My Profile
          </NavLink>
          <NavLink to="/student/apply" className={navLinkClass}>
            <FaPlusCircle className="text-base" /> Apply Admission
          </NavLink>
          <NavLink to="/student/applications" className={navLinkClass}>
            <FaFileAlt className="text-base" /> My Applications
          </NavLink>
          <NavLink to="/student/settings" className={navLinkClass}>
            <FaCog className="text-base" /> Settings
          </NavLink>
        </nav>
      </div>

      {/* Bottom Logout Button */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold px-4 py-2.5 rounded-xl text-xs transition cursor-pointer"
        >
          <FaSignOutAlt /> Log Out
        </button>
      </div>
    </aside>
  );
}