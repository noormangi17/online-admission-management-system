import React from "react";
import Sidebar from "../../components/Student/StudentSidebar";
import Topbar from "../../components/Student/StudentTopbar";
import ApplicationForm from "../../components/common/ApplicationForm";

export default function ApplyAdmission() {
  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar title="Online Admission Application Form" />

        <div className="p-6 sm:p-8 space-y-6 max-w-5xl">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
            <h1 className="text-2xl font-extrabold text-slate-900">
              Submit Your Online Application
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Please fill out all required personal, academic, and program details accurately.
            </p>
          </div>

          <ApplicationForm />
        </div>
      </div>
    </div>
  );
}