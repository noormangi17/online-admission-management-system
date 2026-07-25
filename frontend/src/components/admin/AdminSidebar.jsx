import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { FaChartPie, FaPlusCircle, FaBookOpen, FaFileSignature, FaUsers, FaSignOutAlt, FaShieldAlt, FaTimes } from "react-icons/fa";

export default function AdminSidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login", { replace: true });
  };

  const navLinkClass = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3.5 text-sm font-semibold transition border-l-4 ${
      isActive
        ? "bg-blue-600/10 text-blue-600 border-blue-600 font-extrabold"
        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-transparent"
    }`;

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between">
      <div>
        {/* Top Branding Logo */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold text-lg shadow-sm">
              <FaShieldAlt className="text-yellow-400" />
            </div>
            <div>
              <h1 className="text-base font-extrabold text-slate-900 tracking-tight leading-none">
                Admission AMS
              </h1>
              <span className="text-[10px] text-blue-600 font-extrabold uppercase tracking-widest block mt-0.5">
                Super Admin Desk
              </span>
            </div>
          </div>

          {onClose && (
            <button
              onClick={onClose}
              className="md:hidden text-slate-400 hover:text-slate-600 p-2 rounded-lg"
            >
              <FaTimes className="text-lg" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="mt-4 flex flex-col space-y-1">
          <NavLink to="/admin" end className={navLinkClass} onClick={onClose}>
            <FaChartPie className="text-base" /> Executive Overview
          </NavLink>

          <NavLink to="/admin/add-course" className={navLinkClass} onClick={onClose}>
            <FaPlusCircle className="text-base" /> Add Course
          </NavLink>

          <NavLink to="/admin/manage-courses" className={navLinkClass} onClick={onClose}>
            <FaBookOpen className="text-base" /> Manage Courses
          </NavLink>

          <NavLink to="/admin/applications" className={navLinkClass} onClick={onClose}>
            <FaFileSignature className="text-base" /> Applications Desk
          </NavLink>

          <NavLink to="/admin/users" className={navLinkClass} onClick={onClose}>
            <FaUsers className="text-base" /> User Accounts
          </NavLink>
        </nav>
      </div>

      {/* Bottom Logout Button */}
      <div className="p-4 border-t border-slate-100">
        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold px-4 py-2.5 rounded-xl text-xs transition cursor-pointer"
        >
          <FaSignOutAlt /> Log Out Admin
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r border-slate-200/80 min-h-screen flex-col shrink-0 shadow-xs">
        {sidebarContent}
      </aside>

      {/* Mobile Slide-Out Overlay */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity"
            onClick={onClose}
          ></div>

          <div className="relative w-72 bg-white h-full shadow-2xl z-10 flex flex-col">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}