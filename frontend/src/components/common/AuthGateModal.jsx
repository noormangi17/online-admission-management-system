import React from "react";
import { useNavigate } from "react-router-dom";
import { FaSignInAlt, FaUserPlus, FaTimes, FaUniversity, FaFileAlt, FaCheckCircle, FaLock } from "react-icons/fa";

export default function AuthGateModal({ isOpen, onClose, targetPath = "/student/apply" }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleNavigate = (basePath) => {
    onClose();
    navigate(`${basePath}?redirect=${encodeURIComponent(targetPath)}`);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex justify-center items-center z-50 p-4 overflow-y-auto animate-fadeIn">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden border border-slate-200 text-slate-800 relative">
        
        {/* Top Institutional Header Banner */}
        <div className="bg-slate-900 text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition cursor-pointer"
          >
            <FaTimes className="text-lg" />
          </button>

          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold shadow-md">
              <FaUniversity className="text-xl" />
            </div>
            <div>
              <span className="text-xs uppercase font-extrabold tracking-wider text-blue-400">
                Official Admission Portal
              </span>
              <h2 className="text-xl font-bold">Authentication Gate</h2>
            </div>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Informational Box */}
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex gap-3 items-start text-xs sm:text-sm text-blue-900">
            <FaLock className="text-blue-600 text-lg shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              To submit your online admission application, track merit lists, download fee challans, and receive institutional updates, please log in or create a student account.
            </p>
          </div>

          {/* Action Options Grid */}
          <div className="grid grid-cols-1 gap-3">
            {/* Option A: Existing Applicant Login */}
            <button
              onClick={() => handleNavigate("/login")}
              className="group bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl font-bold flex items-center justify-between transition cursor-pointer shadow-md hover:shadow-lg"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition">
                  <FaSignInAlt />
                </div>
                <div>
                  <span className="block text-sm font-extrabold">Existing Applicant? Log In</span>
                  <span className="text-xs text-blue-100 font-normal">Access your dashboard & saved draft applications</span>
                </div>
              </div>
              <span className="text-xl group-hover:translate-x-1 transition">→</span>
            </button>

            {/* Option B: New Applicant Register */}
            <button
              onClick={() => handleNavigate("/register")}
              className="group bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl font-bold flex items-center justify-between transition cursor-pointer shadow-md hover:shadow-lg"
            >
              <div className="flex items-center gap-3 text-left">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center font-bold text-lg group-hover:scale-105 transition">
                  <FaUserPlus />
                </div>
                <div>
                  <span className="block text-sm font-extrabold">New Applicant? Register First</span>
                  <span className="text-xs text-emerald-100 font-normal">Create a new student account in 1 minute</span>
                </div>
              </div>
              <span className="text-xl group-hover:translate-x-1 transition">→</span>
            </button>
          </div>

          {/* Document Preparation Notice */}
          <div className="border-t border-slate-100 pt-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
              <FaFileAlt className="text-blue-600" /> Documents Needed For Application:
            </h4>
            <div className="grid grid-cols-3 gap-2 text-[11px] text-slate-600">
              <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-xl border border-slate-100">
                <FaCheckCircle className="text-emerald-500 shrink-0" />
                <span>CNIC / B-Form</span>
              </div>
              <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-xl border border-slate-100">
                <FaCheckCircle className="text-emerald-500 shrink-0" />
                <span>Academic Records</span>
              </div>
              <div className="flex items-center gap-1 bg-slate-50 p-2 rounded-xl border border-slate-100">
                <FaCheckCircle className="text-emerald-500 shrink-0" />
                <span>Passport Photo</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-100 flex justify-between items-center text-xs text-slate-500">
          <span>Official University Portal</span>
          <button
            onClick={onClose}
            className="text-slate-600 hover:text-slate-900 font-semibold cursor-pointer"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
