import React, { useState, useEffect } from "react";
import API from "../../services/api";
import { FaPrint, FaTimes, FaUniversity, FaDownload, FaCheckCircle } from "react-icons/fa";

const BACKEND_URL = (import.meta.env.VITE_API_URL || "http://localhost:5000").replace(/\/api\/?$/, "");

export default function ApplicationPrintModal({ applicationId, onClose }) {
  const [application, setApplication] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (applicationId) {
      fetchApplicationDetails();
    }
  }, [applicationId]);

  const fetchApplicationDetails = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get(`/applications/${applicationId}`);
      if (res.data && res.data.success) {
        setApplication(res.data.application);
      } else {
        setError("Failed to load application data.");
      }
    } catch (err) {
      console.error("Error loading application:", err);
      setError(err.response?.data?.message || "Unable to fetch application details.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const downloadServerPDF = async () => {
    if (!applicationId) return;
    try {
      const response = await API.get(`/applications/${applicationId}/pdf`, {
        responseType: "blob",
      });

      const file = new Blob([response.data], { type: "application/pdf" });
      const fileURL = window.URL.createObjectURL(file);
      const link = document.createElement("a");
      link.href = fileURL;
      link.download = `Application_${application?.applicationId || 'Form'}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(fileURL);
    } catch (err) {
      console.error(err);
      alert("Unable to download PDF file.");
    }
  };

  if (!applicationId) return null;

  const p = application?.personalInfo || {};
  const a = application?.academicInfo || {};
  const course = application?.courseApplied || {};
  const year = new Date().getFullYear();

  return (
    <div className="fixed inset-0 bg-black/65 backdrop-blur-xs flex justify-center items-center z-50 p-2 sm:p-4 overflow-y-auto">
      {/* Container */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[95vh] flex flex-col overflow-hidden text-slate-800 print:shadow-none print:m-0 print:p-0 print:max-w-none print:w-full print:h-auto print:rounded-none">
        
        {/* Screen Header Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center print:hidden shrink-0">
          <div className="flex items-center gap-3">
            <FaUniversity className="text-yellow-400 text-2xl" />
            <div>
              <h2 className="text-xl font-bold">Official Admission Form</h2>
              <p className="text-xs text-slate-300">A4 Printable Academic Application Document</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              disabled={loading || !!error}
              className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 font-bold px-4 py-2 rounded-lg text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              <FaPrint /> Print / Save PDF
            </button>

            <button
              onClick={downloadServerPDF}
              disabled={loading || !!error}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-lg text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              <FaDownload /> Server PDF
            </button>

            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white text-2xl font-bold p-1 transition cursor-pointer"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-8 overflow-y-auto print:p-0 print:overflow-visible">
          {loading ? (
            <div className="text-center py-24 print:hidden">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto"></div>
              <p className="mt-4 text-slate-600 font-medium">Generating Application Form...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 print:hidden">
              <div className="text-red-500 text-5xl mb-3">⚠️</div>
              <h3 className="text-xl font-bold text-slate-800">{error}</h3>
              <button
                onClick={onClose}
                className="mt-4 bg-slate-700 text-white px-5 py-2 rounded-lg hover:bg-slate-800 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : application ? (
            
            /* A4 FORMAL PRINTABLE APPLICATION FORM CONTAINER */
            <div className="bg-white border-2 border-slate-800 p-6 sm:p-8 space-y-4 print:border-black print:p-4 print:space-y-3 font-serif text-slate-900 text-xs">

              {/* 1. FORMAL INSTITUTIONAL HEADER */}
              <div className="border-b-2 border-slate-900 pb-3 flex justify-between items-start gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-slate-900 text-white rounded flex items-center justify-center font-bold text-lg print:bg-black">
                      AMS
                    </div>
                    <div>
                      <h1 className="text-xl sm:text-2xl font-extrabold uppercase tracking-wide text-slate-950 print:text-black">
                        ADMISSION MANAGEMENT SYSTEM
                      </h1>
                      <p className="text-[11px] font-semibold text-slate-600 print:text-black uppercase">
                        Office of Admissions & Student Affairs
                      </p>
                    </div>
                  </div>

                  <div className="pt-2">
                    <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900 underline decoration-slate-400">
                      OFFICIAL ADMISSION APPLICATION FORM
                    </h2>
                    <span className="inline-block bg-slate-100 print:bg-slate-200 border border-slate-400 px-2 py-0.5 rounded text-[10px] font-bold text-slate-800 mt-1">
                      Academic Session {year}–{year + 1}
                    </span>
                  </div>
                </div>

                {/* System Info Box */}
                <div className="text-right space-y-1 text-[11px]">
                  <div className="border border-slate-900 p-2 rounded bg-slate-50 print:bg-white inline-block text-left">
                    <div>
                      <span className="text-slate-600 font-medium">Tracking ID: </span>
                      <span className="font-extrabold text-slate-900">{application.applicationId}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 font-medium">Date: </span>
                      <span className="font-bold">{new Date(application.submittedAt).toLocaleDateString()}</span>
                    </div>
                    <div>
                      <span className="text-slate-600 font-medium">Status: </span>
                      <span className="font-bold uppercase text-blue-900 print:text-black">{application.status}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2. PROGRAM APPLIED FOR SECTION */}
              <div className="border border-slate-800 p-2.5 bg-slate-50 print:bg-white rounded-none">
                <h3 className="font-bold text-xs uppercase border-b border-slate-400 pb-1 mb-2 text-slate-900">
                  📌 Section 1: Program & Course Information
                </h3>
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <span className="text-slate-500 font-medium block">Program Applied For:</span>
                    <span className="font-bold text-sm text-slate-900">{course.courseName || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Duration:</span>
                    <span className="font-bold">{course.duration || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Shift / Session:</span>
                    <span className="font-bold">Regular / Morning</span>
                  </div>
                </div>
              </div>

              {/* 3. PERSONAL DETAILS & PASSPORT PHOTO SECTION */}
              <div className="border border-slate-800 p-2.5">
                <h3 className="font-bold text-xs uppercase border-b border-slate-400 pb-1 mb-2 text-slate-900">
                  👤 Section 2: Applicant Personal Details
                </h3>

                <div className="flex gap-4 items-start">
                  {/* Personal Grid */}
                  <div className="flex-1 grid grid-cols-2 gap-y-2 gap-x-4">
                    <div>
                      <span className="text-slate-500 font-medium block">Full Name:</span>
                      <span className="font-bold text-slate-950 uppercase">{p.fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">Father's Name:</span>
                      <span className="font-bold text-slate-950 uppercase">{p.fatherName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">Mother's Name:</span>
                      <span className="font-bold text-slate-950 uppercase">{p.motherName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">Date of Birth:</span>
                      <span className="font-bold">{p.dob ? new Date(p.dob).toLocaleDateString() : "N/A"}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">Gender:</span>
                      <span className="font-bold capitalize">{p.gender}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">Nationality:</span>
                      <span className="font-bold">Pakistani</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">Religion / Blood Group:</span>
                      <span className="font-bold">Islam / O+</span>
                    </div>
                    <div>
                      <span className="text-slate-500 font-medium block">CNIC / B-Form No:</span>
                      <span className="font-bold">{p.cnic || "N/A"}</span>
                    </div>
                  </div>

                  {/* Passport Photo Frame */}
                  <div className="w-24 h-28 border-2 border-slate-800 rounded flex flex-col items-center justify-center text-center p-1 bg-slate-50 print:bg-white shrink-0 overflow-hidden">
                    {application.documents?.profilePhoto ? (
                      <img
                        src={
                          application.documents.profilePhoto.startsWith("http://") ||
                          application.documents.profilePhoto.startsWith("https://")
                            ? application.documents.profilePhoto
                            : `${BACKEND_URL}${application.documents.profilePhoto}`
                        }
                        alt="Passport Photo"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="text-[9px] text-slate-500">
                        <span className="block font-bold">Attach</span>
                        <span>Passport Size</span>
                        <span>Photograph</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. CONTACT DETAILS */}
              <div className="border border-slate-800 p-2.5">
                <h3 className="font-bold text-xs uppercase border-b border-slate-400 pb-1 mb-2 text-slate-900">
                  📞 Section 3: Contact & Address Details
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  <div>
                    <span className="text-slate-500 font-medium block">Email Address:</span>
                    <span className="font-bold">{p.email}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Phone Number:</span>
                    <span className="font-bold">{p.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Emergency Guardian Contact:</span>
                    <span className="font-bold">{p.phone}</span>
                  </div>
                  <div className="col-span-2 md:col-span-3">
                    <span className="text-slate-500 font-medium block">Permanent Address:</span>
                    <span className="font-bold">{p.address}</span>
                  </div>
                </div>
              </div>

              {/* 5. ACADEMIC QUALIFICATIONS TABLE */}
              <div className="border border-slate-800 p-2.5">
                <h3 className="font-bold text-xs uppercase border-b border-slate-400 pb-1 mb-2 text-slate-900">
                  🎓 Section 4: Academic Record
                </h3>

                <table className="w-full border-collapse border border-slate-800 text-[11px] text-center">
                  <thead>
                    <tr className="bg-slate-200 print:bg-slate-300 font-bold border-b border-slate-800">
                      <th className="border border-slate-800 p-1">Level / Certificate</th>
                      <th className="border border-slate-800 p-1">Board / University</th>
                      <th className="border border-slate-800 p-1">Passing Year</th>
                      <th className="border border-slate-800 p-1">Obtained Percentage</th>
                      <th className="border border-slate-800 p-1">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="border border-slate-800 p-1 font-semibold">{a.previousQualification || "Matric / HSSC"}</td>
                      <td className="border border-slate-800 p-1">{a.instituteName}</td>
                      <td className="border border-slate-800 p-1">{a.passingYear}</td>
                      <td className="border border-slate-800 p-1 font-bold">{a.percentage}%</td>
                      <td className="border border-slate-800 p-1">Passed</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 6. FEE PAYMENT & CHALLAN RECORD */}
              <div className="border border-slate-800 p-2.5 bg-slate-50 print:bg-white">
                <h3 className="font-bold text-xs uppercase border-b border-slate-400 pb-1 mb-2 text-slate-900">
                  💳 Section 5: Admission Processing Fee Record
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  <div>
                    <span className="text-slate-500 font-medium block">Challan Number:</span>
                    <span className="font-bold text-purple-900 print:text-black">{application.challanNumber || "CHAL-2026-0001"}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Payment Status:</span>
                    <span className="font-bold uppercase text-emerald-800 print:text-black">
                      {application.challanStatus || "Pending"}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Total Payable Fee:</span>
                    <span className="font-bold">Rs. {((course.fee || 0) + 500).toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-medium block">Authorized Bank:</span>
                    <span className="font-bold">HBL / ABL Branches</span>
                  </div>
                </div>
              </div>

              {/* 7. UNDERTAKING & SIGNATURE BLOCKS */}
              <div className="border border-slate-800 p-3 space-y-3">
                <h3 className="font-bold text-xs uppercase border-b border-slate-400 pb-1 text-slate-900">
                  📜 Section 6: Applicant Declaration & Undertaking
                </h3>

                <p className="text-[10px] text-justify leading-relaxed text-slate-800 print:text-black">
                  I hereby solemnly declare that all information supplied by me in this application form is true, accurate, and complete to the best of my knowledge. I understand that any false statement or willful omission may lead to immediate cancellation of my admission and appropriate disciplinary action. I agree to abide by all the rules, regulations, and instructions enforced by the institution.
                </p>

                {/* Signature Blocks */}
                <div className="pt-6 grid grid-cols-2 gap-8 text-center text-[10px]">
                  <div>
                    <div className="border-b-2 border-slate-800 mb-1 h-8"></div>
                    <span className="font-bold uppercase text-slate-900">Applicant Signature</span>
                    <span className="block text-slate-500">Date: ____/____/2026</span>
                  </div>

                  <div>
                    <div className="border-b-2 border-slate-800 mb-1 h-8"></div>
                    <span className="font-bold uppercase text-slate-900">Parent / Guardian Signature</span>
                    <span className="block text-slate-500">Date: ____/____/2026</span>
                  </div>
                </div>
              </div>

            </div>
          ) : null}
        </div>

        {/* Modal Footer Bar - Screen Only */}
        <div className="bg-slate-100 px-6 py-3 flex justify-between items-center print:hidden border-t shrink-0">
          <span className="text-xs text-slate-500">
            Formal Academic Document • Fits standard A4 paper size.
          </span>
          <button
            onClick={onClose}
            className="bg-slate-700 hover:bg-slate-800 text-white px-5 py-2 rounded-lg text-xs font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
