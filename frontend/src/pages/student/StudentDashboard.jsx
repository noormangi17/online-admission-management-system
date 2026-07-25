import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../../components/Student/StudentSidebar";
import Topbar from "../../components/Student/StudentTopbar";
import ChallanModal from "../../components/Student/ChallanModal";
import ApplicationPrintModal from "../../components/Student/ApplicationPrintModal";
import { useAuth } from "../../context/AuthContext";
import API from "../../services/api";
import { FaGraduationCap, FaPlusCircle, FaFileAlt, FaReceipt, FaCheckCircle, FaClock, FaEye, FaUniversity } from "react-icons/fa";

export default function StudentDashboard() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [challanAppId, setChallanAppId] = useState(null);
  const [printAppId, setPrintAppId] = useState(null);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await API.get("/applications/my");
      if (res.data && res.data.success) {
        setApplications(res.data.applications || []);
      }
    } catch (err) {
      console.error("Dashboard error loading applications:", err);
      try {
        const profRes = await API.get("/auth/profile");
        if (profRes.data && profRes.data.success) {
          setApplications(profRes.data.applications || []);
        }
      } catch (e) {
        console.error("Profile fallback error:", e);
      }
    } finally {
      setLoading(false);
    }
  };

  const pendingCount = applications.filter(a => a.status === "pending" || a.status === "under_review").length;
  const approvedCount = applications.filter(a => a.status === "approved").length;
  const paidCount = applications.filter(a => a.challanStatus === "Paid" || a.challanStatus === "Verified").length;

  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title="Student Portal Overview"
          onToggleMobileSidebar={() => setIsMobileSidebarOpen((v) => !v)}
        />

        <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-7xl">
          
          {/* HERO GREETING CARD */}
          <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden border border-slate-800">
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-wider">
                  <FaUniversity className="text-yellow-400" /> Academic Session 2026–2027
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                  Welcome Back, {user?.name || "Student"}!
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
                  Manage your online admission applications, track document verification status, and print official 3-copy fee deposit challans.
                </p>
              </div>

              <Link
                to="/student/apply"
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl text-xs sm:text-sm flex items-center gap-2 transition shadow-lg shrink-0"
              >
                <FaPlusCircle className="text-base" /> Apply New Course
              </Link>
            </div>
          </div>

          {/* STAT WIDGET CARDS GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total Submitted</span>
                <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                  <FaFileAlt />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-slate-900">{applications.length}</p>
              <p className="text-xs text-slate-500">Active Applications</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Pending Review</span>
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                  <FaClock />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-amber-600">{pendingCount}</p>
              <p className="text-xs text-slate-500">Under officer verification</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Admitted / Approved</span>
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                  <FaCheckCircle />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-emerald-600">{approvedCount}</p>
              <p className="text-xs text-slate-500">Merit confirmed</p>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md transition space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Fee Challans Paid</span>
                <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                  <FaReceipt />
                </div>
              </div>
              <p className="text-3xl font-extrabold text-purple-600">{paidCount}</p>
              <p className="text-xs text-slate-500">Challan verified</p>
            </div>
          </div>

          {/* RECENT APPLICATIONS TABLE CARD */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <div>
                <h3 className="font-extrabold text-slate-900 text-lg">Recent Applications Overview</h3>
                <p className="text-xs text-slate-500">Your submitted program application records</p>
              </div>

              <Link
                to="/student/applications"
                className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:underline"
              >
                View All Applications →
              </Link>
            </div>

            {loading ? (
              <div className="text-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent mx-auto"></div>
                <p className="text-xs text-slate-500 mt-2">Loading applications...</p>
              </div>
            ) : applications.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <div className="w-12 h-12 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto text-xl">
                  <FaFileAlt />
                </div>
                <h4 className="font-bold text-slate-800 text-sm">No Applications Submitted Yet</h4>
                <p className="text-xs text-slate-500 max-w-sm mx-auto">
                  Start your admission process today by selecting a program and submitting your form online.
                </p>
                <Link
                  to="/student/apply"
                  className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition"
                >
                  Apply Now
                </Link>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200/80">
                    <tr>
                      <th className="px-6 py-3.5">Tracking ID</th>
                      <th className="px-6 py-3.5">Program Applied</th>
                      <th className="px-6 py-3.5">Submitted Date</th>
                      <th className="px-6 py-3.5">App Status</th>
                      <th className="px-6 py-3.5">Fee Challan</th>
                      <th className="px-6 py-3.5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-800">
                    {applications.slice(0, 5).map((app) => (
                      <tr key={app._id} className="hover:bg-slate-50/80 transition">
                        <td className="px-6 py-4 font-extrabold text-slate-900">{app.applicationId}</td>
                        <td className="px-6 py-4 font-bold text-blue-700">{app.courseApplied?.courseName || "N/A"}</td>
                        <td className="px-6 py-4 text-slate-600">{new Date(app.submittedAt).toLocaleDateString()}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            app.status === "approved"
                              ? "bg-emerald-100 text-emerald-800"
                              : app.status === "rejected"
                              ? "bg-red-100 text-red-800"
                              : "bg-amber-100 text-amber-800"
                          }`}>
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                            app.challanStatus === "Paid" || app.challanStatus === "Verified"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-purple-100 text-purple-800"
                          }`}>
                            {app.challanStatus || "Pending"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => setPrintAppId(app._id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <FaEye /> View Form
                            </button>
                            <button
                              onClick={() => setChallanAppId(app._id)}
                              className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <FaReceipt /> Challan
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* MODALS */}
      {challanAppId && (
        <ChallanModal
          applicationId={challanAppId}
          onClose={() => setChallanAppId(null)}
        />
      )}

      {printAppId && (
        <ApplicationPrintModal
          applicationId={printAppId}
          onClose={() => setPrintAppId(null)}
        />
      )}
    </div>
  );
}