import React from "react";
import { useAuth } from "../../context/AuthContext";
import NotificationDropdown from "./NotificationDropdown";
import { FaUserGraduate } from "react-icons/fa";

export default function Topbar({ title = "Student Portal Overview" }) {
  const { user } = useAuth();

  return (
    <header className="bg-white border-b border-slate-200/80 px-6 py-4 flex justify-between items-center sticky top-0 z-30 shadow-xs">
      <div>
        <h2 className="text-xl font-extrabold text-slate-900 tracking-tight">
          {title}
        </h2>
        <p className="text-xs text-slate-500 font-medium">
          Official Applicant Workspace • Academic Session 2026–2027
        </p>
      </div>

      <div className="flex items-center gap-4">
        <NotificationDropdown darkBg={false} />

        <div className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-xl">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center text-xs font-bold uppercase">
            <FaUserGraduate />
          </div>
          <div>
            <span className="font-bold text-slate-900 text-xs block leading-none">
              {user?.name}
            </span>
            <span className="text-[9px] font-semibold text-blue-600 uppercase tracking-wider block mt-0.5">
              Active Applicant
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}