import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import API from "../../services/api";
import StudentLayout from "../../components/Student/StudentLayout";
import { resolveFileUrl } from "../../utils/urlHelper";
import ChallanModal from "../../components/Student/ChallanModal";
import ApplicationPrintModal from "../../components/Student/ApplicationPrintModal";
import {
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaFileAlt,
  FaEdit,
  FaSave,
  FaDownload,
  FaCheckCircle,
  FaClock,
  FaIdCard,
  FaTimes,
  FaUniversity,
  FaReceipt,
  FaPlusCircle,
  FaEye,
  FaLayerGroup
} from "react-icons/fa";

const BACKEND_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/api\/?$/, "");

export default function MyProfile() {
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("personal"); // 'personal' | 'applications'
  const [isEditing, setIsEditing] = useState(false);
  const [updating, setUpdating] = useState(false);

  const [studentInfo, setStudentInfo] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const [applications, setApplications] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  const [challanAppId, setChallanAppId] = useState(null);
  const [printAppId, setPrintAppId] = useState(null);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      setLoading(true);

      // Try fetching structured profile endpoint
      try {
        const res = await API.get("/auth/profile");
        if (res.data && res.data.success) {
          if (res.data.studentInfo) {
            setStudentInfo({
              name: res.data.studentInfo.name || "",
              email: res.data.studentInfo.email || "",
              phone: res.data.studentInfo.phone || "",
              address: res.data.studentInfo.address || "",
            });
          }
          if (Array.isArray(res.data.applications)) {
            setApplications(res.data.applications);
          }
          return;
        }
      } catch (e) {
        // Fallback to me + applications/my
      }

      const [userRes, appRes] = await Promise.allSettled([
        API.get("/auth/me"),
        API.get("/applications/my"),
      ]);

      if (userRes.status === "fulfilled" && userRes.value.data?.user) {
        const u = userRes.value.data.user;
        setStudentInfo({
          name: u.name || "",
          email: u.email || "",
          phone: u.phone || "",
          address: u.address || "",
        });
      }

      if (appRes.status === "fulfilled" && Array.isArray(appRes.value.data?.applications)) {
        setApplications(appRes.value.data.applications);
      }
    } catch (err) {
      console.error("Profile load error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setStudentInfo((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const updateProfile = async (e) => {
    if (e) e.preventDefault();
    try {
      setUpdating(true);
      await API.put("/auth/profile", {
        name: studentInfo.name,
        phone: studentInfo.phone,
        address: studentInfo.address,
      });

      Swal.fire({
        icon: "success",
        title: "Profile Updated",
        text: "Your student credentials have been saved successfully.",
        timer: 2000,
        showConfirmButton: false,
      });

      setIsEditing(false);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Update Failed",
        text: err.response?.data?.message || "Unable to update profile details.",
      });
    } finally {
      setUpdating(false);
    }
  };

  const downloadPDF = async (appId, appTrackingId) => {
    try {
      const response = await API.get(`/applications/${appId}/pdf`, {
        responseType: "blob",
      });

      const file = new Blob([response.data], { type: "application/pdf" });
      const fileURL = window.URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = fileURL;
      link.download = `Application_${appTrackingId || 'Form'}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(fileURL);
    } catch (err) {
      console.error(err);
      Swal.fire({
        icon: "error",
        title: "Download Failed",
        text: "Unable to download application PDF.",
      });
    }
  };

  const statusBadge = (status) => {
    switch (status) {
      case "approved":
        return { text: "Admitted / Approved", cls: "bg-green-100 text-green-800" };
      case "under_review":
        return { text: "Under Review", cls: "bg-amber-100 text-amber-800" };
      case "rejected":
        return { text: "Rejected", cls: "bg-red-100 text-red-800" };
      default:
        return { text: "Pending Review", cls: "bg-blue-100 text-blue-800" };
    }
  };

  const latestApp = applications[0] || null;
  const personalInfo = latestApp?.personalInfo;
  const academicInfo = latestApp?.academicInfo;

  return (
    <StudentLayout>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* PAGE TOP HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Student Account & Applications Profile
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Manage your personal credentials, contact details, and review all your submitted program applications.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/student/apply"
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition cursor-pointer shadow-sm"
            >
              <FaPlusCircle /> Apply New Course
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl p-16 text-center shadow-sm border border-slate-100">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto"></div>
            <p className="mt-4 text-slate-500 font-medium">Loading profile records...</p>
          </div>
        ) : (
          <div className="space-y-6">

            {/* HERO PROFILE HEADER CARD */}
            <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none"></div>

              <div className="flex flex-col md:flex-row items-center md:items-start gap-6 relative z-10">
                {/* Avatar */}
                <div className="relative group shrink-0">
                  <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-white/10 border-2 border-white/20 backdrop-blur-md flex items-center justify-center text-3xl sm:text-4xl font-extrabold text-white shadow-lg overflow-hidden">
                    {latestApp?.documents?.profilePhoto ? (
                      <img
                        src={resolveFileUrl(latestApp.documents.profilePhoto)}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>{studentInfo.name ? studentInfo.name.charAt(0).toUpperCase() : "S"}</span>
                    )}
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-2 rounded-full border-2 border-blue-900 shadow-md text-xs" title="Verified Account">
                    <FaCheckCircle />
                  </div>
                </div>

                {/* Account Details */}
                <div className="flex-1 text-center md:text-left space-y-3">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                      {studentInfo.name || "Student Name"}
                    </h2>
                    <p className="text-blue-200 text-sm mt-0.5">
                      Registered Email: <span className="font-semibold">{studentInfo.email}</span>
                    </p>
                  </div>

                  {/* Summary Pills */}
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 pt-1">
                    <span className="bg-white/15 backdrop-blur-md text-white text-xs font-semibold px-3 py-1.5 rounded-lg border border-white/10 flex items-center gap-1.5">
                      <FaLayerGroup className="text-yellow-400" />
                      Applications Submitted: <strong className="text-yellow-300">{applications.length}</strong>
                    </span>

                    <span className="bg-emerald-500/20 backdrop-blur-md text-emerald-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-emerald-400/30 flex items-center gap-1.5">
                      <FaCheckCircle className="text-emerald-400" /> Active Student Account
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* TAB CONTROLS */}
            <div className="flex border-b border-slate-200 bg-white rounded-2xl p-2 shadow-xs gap-2">
              <button
                onClick={() => setActiveTab("personal")}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                  activeTab === "personal"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <FaUser /> Personal & Academic Details
              </button>

              <button
                onClick={() => setActiveTab("applications")}
                className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                  activeTab === "applications"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                <FaFileAlt /> My Applications ({applications.length})
              </button>
            </div>

            {/* TAB 1: PERSONAL & ACADEMIC DETAILS */}
            {activeTab === "personal" && (
              <div className="space-y-6">
                {/* Header Edit Button */}
                <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200">
                  <span className="text-xs font-semibold text-slate-500">
                    Single source of truth for your student credentials and qualifications.
                  </span>
                  <button
                    onClick={() => setIsEditing((prev) => !prev)}
                    className={`px-4 py-2 rounded-lg font-semibold text-xs flex items-center gap-2 transition cursor-pointer ${
                      isEditing
                        ? "bg-slate-200 text-slate-800 hover:bg-slate-300"
                        : "bg-blue-600 text-white hover:bg-blue-700"
                    }`}
                  >
                    {isEditing ? (
                      <>
                        <FaTimes /> Cancel Edit
                      </>
                    ) : (
                      <>
                        <FaEdit /> Edit Account Info
                      </>
                    )}
                  </button>
                </div>

                {isEditing ? (
                  /* EDIT FORM MODE */
                  <form onSubmit={updateProfile} className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
                    <div className="border-b pb-4 flex justify-between items-center">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">Edit Student Information</h3>
                        <p className="text-xs text-slate-500">Modify your account contact details below.</p>
                      </div>
                      <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                        Editing Active
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={studentInfo.name}
                          onChange={handleChange}
                          required
                          className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium text-sm transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Email Address (Read Only)
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={studentInfo.email}
                          disabled
                          className="w-full border border-slate-200 rounded-xl px-4 py-3 bg-slate-100 text-slate-500 font-medium text-sm cursor-not-allowed"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Phone Number
                        </label>
                        <input
                          type="text"
                          name="phone"
                          value={studentInfo.phone}
                          onChange={handleChange}
                          placeholder="03XXXXXXXXX"
                          className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium text-sm transition"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                          Address / City
                        </label>
                        <input
                          type="text"
                          name="address"
                          value={studentInfo.address}
                          onChange={handleChange}
                          placeholder="Complete Postal Address"
                          className="w-full border border-slate-300 rounded-xl px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 font-medium text-sm transition"
                        />
                      </div>
                    </div>

                    <div className="pt-4 border-t flex justify-end gap-3">
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-5 py-2.5 rounded-xl font-semibold text-sm text-slate-700 bg-slate-100 hover:bg-slate-200 transition cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={updating}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold text-sm flex items-center gap-2 transition cursor-pointer shadow-sm disabled:opacity-50"
                      >
                        <FaSave /> {updating ? "Saving..." : "Save Changes"}
                      </button>
                    </div>
                  </form>
                ) : (
                  /* READ-ONLY CARDS */
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* PERSONAL INFO CARD */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition space-y-4">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center font-bold">
                          <FaUser />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-base">Personal Information</h3>
                          <p className="text-xs text-slate-500">Student identity and credentials</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
                        <div>
                          <span className="text-slate-400 font-medium block">Full Name</span>
                          <span className="font-semibold text-slate-800">{studentInfo.name || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Father's Name</span>
                          <span className="font-semibold text-slate-800">{personalInfo?.fatherName || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Date of Birth</span>
                          <span className="font-semibold text-slate-800">
                            {personalInfo?.dob ? new Date(personalInfo.dob).toLocaleDateString() : "N/A"}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Gender</span>
                          <span className="font-semibold text-slate-800 capitalize">{personalInfo?.gender || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Mother's Name</span>
                          <span className="font-semibold text-slate-800">{personalInfo?.motherName || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">CNIC / B-Form</span>
                          <span className="font-semibold text-slate-800">{personalInfo?.cnic || "N/A"}</span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-medium block">Nationality</span>
                          <span className="font-semibold text-slate-800">Pakistani</span>
                        </div>
                      </div>
                    </div>

                    {/* CONTACT DETAILS CARD */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition space-y-4">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                          <FaPhone />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-base">Contact Details</h3>
                          <p className="text-xs text-slate-500">Phone numbers, email and addresses</p>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs sm:text-sm">
                        <div className="flex items-start gap-2.5">
                          <FaEnvelope className="text-slate-400 mt-1 shrink-0" />
                          <div>
                            <span className="text-slate-400 font-medium block">Email Address</span>
                            <span className="font-semibold text-slate-800">{studentInfo.email || "N/A"}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <FaPhone className="text-slate-400 mt-1 shrink-0" />
                          <div>
                            <span className="text-slate-400 font-medium block">Phone Number</span>
                            <span className="font-semibold text-slate-800">{studentInfo.phone || personalInfo?.phone || "N/A"}</span>
                          </div>
                        </div>

                        <div className="flex items-start gap-2.5">
                          <FaMapMarkerAlt className="text-slate-400 mt-1 shrink-0" />
                          <div>
                            <span className="text-slate-400 font-medium block">Address</span>
                            <span className="font-semibold text-slate-800">{studentInfo.address || personalInfo?.address || "N/A"}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* ACADEMIC BACKGROUND CARD */}
                    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition space-y-4 md:col-span-2">
                      <div className="flex items-center gap-3 border-b border-slate-100 pb-3">
                        <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                          <FaGraduationCap />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900 text-base">Academic Background & Qualifications</h3>
                          <p className="text-xs text-slate-500">Matriculation and Intermediate examination history</p>
                        </div>
                      </div>

                      {academicInfo ? (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm">
                          <div>
                            <span className="text-slate-400 font-medium block">Previous Qualification</span>
                            <span className="font-semibold text-slate-800">{academicInfo.previousQualification}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-medium block">Percentage / Score</span>
                            <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded font-bold">
                              {academicInfo.percentage}%
                            </span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-medium block">Passing Year</span>
                            <span className="font-semibold text-slate-800">{academicInfo.passingYear}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 font-medium block">Institute / Board Name</span>
                            <span className="font-semibold text-slate-800">{academicInfo.instituteName}</span>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-slate-400 italic py-2">
                          No application records submitted yet. Fill out the Admission Form to populate academic details.
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB 2: MY APPLICATIONS (HANDLES 1 TO N APPLICATIONS) */}
            {activeTab === "applications" && (
              <div className="space-y-6">
                {applications.length === 0 ? (
                  <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm space-y-4">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto text-2xl">
                      <FaFileAlt />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800">No Submitted Applications</h3>
                      <p className="text-slate-500 text-sm max-w-md mx-auto mt-1">
                        You have not submitted any admission applications yet. You can apply for any available program right now.
                      </p>
                    </div>
                    <Link
                      to="/student/apply"
                      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl transition shadow-sm text-sm"
                    >
                      <FaPlusCircle /> Submit New Admission Application
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {applications.map((app) => {
                      const st = statusBadge(app.status);
                      const courseName = app.courseApplied?.courseName || "Program";
                      const challanStatus = app.challanStatus || "Pending";

                      return (
                        <div
                          key={app._id}
                          className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition space-y-4 flex flex-col justify-between"
                        >
                          <div>
                            {/* Card Top Row: App ID & Status */}
                            <div className="flex justify-between items-start gap-2 mb-3">
                              <span className="bg-slate-100 text-slate-800 font-extrabold text-xs px-3 py-1 rounded-lg border border-slate-200">
                                {app.applicationId}
                              </span>
                              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${st.cls}`}>
                                {st.text}
                              </span>
                            </div>

                            {/* Program Header */}
                            <h3 className="text-lg font-bold text-slate-900 leading-snug">
                              {courseName}
                            </h3>
                            {app.courseApplied?.duration && (
                              <p className="text-xs text-slate-500 mt-0.5">
                                Duration: {app.courseApplied.duration}
                              </p>
                            )}

                            {/* Details List */}
                            <div className="mt-4 pt-3 border-t border-slate-100 space-y-2 text-xs">
                              <div className="flex justify-between text-slate-600">
                                <span>Date Submitted:</span>
                                <span className="font-semibold text-slate-800">
                                  {new Date(app.submittedAt).toLocaleDateString()}
                                </span>
                              </div>

                              <div className="flex justify-between text-slate-600">
                                <span>Challan Number:</span>
                                <span className="font-bold text-purple-700">
                                  {app.challanNumber || "CHAL-2026-XXXX"}
                                </span>
                              </div>

                              <div className="flex justify-between items-center text-slate-600">
                                <span>Fee Payment Status:</span>
                                <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                  challanStatus === 'Paid' || challanStatus === 'Verified'
                                    ? 'bg-green-100 text-green-800'
                                    : 'bg-amber-100 text-amber-800'
                                }`}>
                                  {challanStatus}
                                </span>
                              </div>
                            </div>
                          </div>

                          {/* Action Buttons */}
                          <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            <button
                              onClick={() => setPrintAppId(app._id)}
                              className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                            >
                              <FaEye /> Form PDF
                            </button>

                            <button
                              onClick={() => setChallanAppId(app._id)}
                              className="bg-purple-600 hover:bg-purple-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                            >
                              <FaReceipt /> Print Challan
                            </button>

                            <button
                              onClick={() => downloadPDF(app._id, app.applicationId)}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                            >
                              <FaDownload /> PDF
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

          </div>
        )}

        {/* APPLICATION DETAILS MODAL */}
        {selectedApp && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-xs flex justify-center items-center z-50 p-4 overflow-y-auto">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto text-slate-800 space-y-6">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <h2 className="text-xl font-bold text-slate-900">Application Details</h2>
                  <span className="text-xs font-semibold text-blue-600">{selectedApp.applicationId}</span>
                </div>
                <button
                  onClick={() => setSelectedApp(null)}
                  className="text-slate-400 hover:text-slate-600 text-2xl font-bold p-1 cursor-pointer"
                >
                  <FaTimes />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6 text-sm">
                <div className="space-y-2">
                  <h3 className="font-bold text-blue-700 border-b pb-1">Personal Details</h3>
                  <p><strong>Name:</strong> {selectedApp.personalInfo?.fullName}</p>
                  <p><strong>Father Name:</strong> {selectedApp.personalInfo?.fatherName}</p>
                  <p><strong>Mother Name:</strong> {selectedApp.personalInfo?.motherName}</p>
                  <p><strong>Email:</strong> {selectedApp.personalInfo?.email}</p>
                  <p><strong>Phone:</strong> {selectedApp.personalInfo?.phone}</p>
                  <p><strong>Gender:</strong> {selectedApp.personalInfo?.gender}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-blue-700 border-b pb-1">Academic & Course</h3>
                  <p><strong>Program:</strong> {selectedApp.courseApplied?.courseName}</p>
                  <p><strong>Qualification:</strong> {selectedApp.academicInfo?.previousQualification}</p>
                  <p><strong>Percentage:</strong> {selectedApp.academicInfo?.percentage}%</p>
                  <p><strong>Passing Year:</strong> {selectedApp.academicInfo?.passingYear}</p>
                  <p><strong>Institute:</strong> {selectedApp.academicInfo?.instituteName}</p>
                </div>
              </div>

              <div className="flex justify-between items-center pt-4 border-t">
                <button
                  onClick={() => {
                    setChallanAppId(selectedApp._id);
                    setSelectedApp(null);
                  }}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2.5 rounded-xl font-semibold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <FaReceipt /> Print Fee Challan
                </button>

                <button
                  onClick={() => setSelectedApp(null)}
                  className="bg-slate-700 text-white px-6 py-2.5 rounded-xl font-semibold text-xs hover:bg-slate-800 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {/* PAYMENT CHALLAN MODAL */}
        {challanAppId && (
          <ChallanModal
            applicationId={challanAppId}
            onClose={() => setChallanAppId(null)}
          />
        )}

        {/* OFFICIAL APPLICATION PRINT MODAL */}
        {printAppId && (
          <ApplicationPrintModal
            applicationId={printAppId}
            onClose={() => setPrintAppId(null)}
          />
        )}

      </div>
    </StudentLayout>
  );
}