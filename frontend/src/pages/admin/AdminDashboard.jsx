import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../services/api";
import AdminLayout from "../../components/admin/AdminLayout";
import { FaBookOpen, FaFileSignature, FaUserGraduate, FaUserShield, FaPlusCircle, FaArrowRight, FaUniversity } from "react-icons/fa";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalCourses: 0,
    totalStudents: 0,
    totalApplications: 0,
    totalOfficers: 0,
  });

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const res = await API.get("/dashboard/stats");
      if (res.data && res.data.stats) {
        setStats(res.data.stats);
      }
    } catch (err) {
      console.error("Dashboard Error:", err);
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        
        {/* EXECUTIVE BANNER */}
        <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-slate-800">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
                <FaUniversity className="text-yellow-400" /> Executive Secretariat
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                Super Admin Overview
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                Monitor university course offerings, manage applicant submissions, review verified fee challans, and govern user accounts.
              </p>
            </div>

            <Link
              to="/admin/add-course"
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl text-xs sm:text-sm flex items-center gap-2 transition shadow-lg shrink-0"
            >
              <FaPlusCircle className="text-base" /> Add New Course
            </Link>
          </div>
        </div>

        {/* STAT WIDGETS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Courses</span>
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                <FaBookOpen />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{stats.totalCourses}</p>
            <p className="text-xs text-slate-500">Offered Programs</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Applications</span>
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                <FaFileSignature />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-emerald-600">{stats.totalApplications}</p>
            <p className="text-xs text-slate-500">Received Submissions</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Registered Students</span>
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                <FaUserGraduate />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-purple-600">{stats.totalStudents}</p>
            <p className="text-xs text-slate-500">Student Accounts</p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Admission Officers</span>
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                <FaUserShield />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-amber-600">{stats.totalOfficers}</p>
            <p className="text-xs text-slate-500">Authorized Personnel</p>
          </div>
        </div>

        {/* QUICK MANAGEMENT CARDS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            to="/admin/manage-courses"
            className="group bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-500/50 transition space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold group-hover:scale-105 transition">
              <FaBookOpen />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Course Management</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Create, edit, activate, or archive university course offerings, eligibility criteria, and fee structures.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 group-hover:translate-x-1 transition">
              Manage Courses <FaArrowRight className="text-[10px]" />
            </span>
          </Link>

          <Link
            to="/admin/applications"
            className="group bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-emerald-500/50 transition space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold group-hover:scale-105 transition">
              <FaFileSignature />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">Applications Desk</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Review applicant details, verify marksheet documents, update admission status, and print fee challans.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 group-hover:translate-x-1 transition">
              Review Applications <FaArrowRight className="text-[10px]" />
            </span>
          </Link>

          <Link
            to="/admin/users"
            className="group bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md hover:border-purple-500/50 transition space-y-3"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold group-hover:scale-105 transition">
              <FaUserGraduate />
            </div>
            <h3 className="font-extrabold text-slate-900 text-base">User Governance</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Manage student accounts, assign admission officer privileges, and audit system user credentials.
            </p>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 group-hover:translate-x-1 transition">
              Manage Users <FaArrowRight className="text-[10px]" />
            </span>
          </Link>
        </div>

      </div>
    </AdminLayout>
  );
}