import React from "react";
import { useAuth } from "../../context/AuthContext";
import NotificationDropdown from "./NotificationDropdown";
import { FaUserGraduate, FaBars } from "react-icons/fa";

export default function Topbar({ title = "Student Portal Overview", onToggleMobileSidebar }) {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200/80 px-4 sm:px-6 py-4 flex justify-between items-center sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Toggle */}
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden text-slate-700 hover:text-blue-600 p-2 rounded-xl bg-slate-100 border border-slate-200 focus:outline-none cursor-pointer"
          aria-label="Open Navigation Menu"
        >
          <FaBars className="text-base" />
        </button>

        <div>
          <h2 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-[10px] sm:text-xs text-slate-500 font-medium hidden sm:block">
            Official Applicant Workspace • Academic Session 2026–2027
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <NotificationDropdown darkBg={false} />

        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-2.5 sm:px-3 py-1.5 rounded-xl">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold uppercase shrink-0">
            <FaUserGraduate />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-slate-900 text-xs block leading-none truncate max-w-[100px]">
              {user?.name}
            </span>
            <span className="text-[9px] font-semibold text-blue-600 uppercase tracking-wider block mt-0.5">
              Applicant
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}