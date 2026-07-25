import React, { useState, useEffect } from "react";
import API from "../../services/api";
import { FaPrint, FaTimes, FaUniversity } from "react-icons/fa";

export default function ChallanModal({ applicationId, onClose }) {
  const [challan, setChallan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (applicationId) {
      fetchChallan();
    }
  }, [applicationId]);

  const fetchChallan = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await API.get(`/applications/${applicationId}/challan`);
      if (res.data && res.data.success) {
        setChallan(res.data.challan);
      } else {
        setError("Failed to load challan data.");
      }
    } catch (err) {
      console.error("Error loading challan:", err);
      setError(err.response?.data?.message || "Unable to fetch payment challan details.");
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (!applicationId) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex justify-center items-center z-50 p-4 overflow-y-auto">
      {/* Modal Container */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[92vh] flex flex-col overflow-hidden text-gray-800 print:shadow-none print:m-0 print:p-0 print:max-w-none print:w-full print:h-auto print:rounded-none">
        
        {/* Header - Screen Only */}
        <div className="bg-blue-800 text-white px-6 py-4 flex justify-between items-center print:hidden">
          <div className="flex items-center gap-3">
            <FaUniversity className="text-yellow-400 text-2xl" />
            <div>
              <h2 className="text-xl font-bold">Academic Payment Fee Challan</h2>
              <p className="text-xs text-blue-200">Official 3-Copy Bank Challan</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              disabled={loading || !!error}
              className="bg-yellow-400 hover:bg-yellow-300 text-blue-950 font-bold px-4 py-2 rounded-lg flex items-center gap-2 transition cursor-pointer disabled:opacity-50"
            >
              <FaPrint /> Print / Save PDF
            </button>
            <button
              onClick={onClose}
              className="text-gray-300 hover:text-white text-2xl font-bold p-1 transition cursor-pointer"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto print:p-2 print:overflow-visible">
          {loading ? (
            <div className="text-center py-20 print:hidden">
              <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto"></div>
              <p className="mt-4 text-gray-600 font-medium">Generating Payment Challan...</p>
            </div>
          ) : error ? (
            <div className="text-center py-16 print:hidden">
              <div className="text-red-500 text-5xl mb-3">⚠️</div>
              <h3 className="text-xl font-bold text-gray-800">{error}</h3>
              <button
                onClick={onClose}
                className="mt-4 bg-gray-600 text-white px-5 py-2 rounded-lg hover:bg-gray-700 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          ) : challan ? (
            <div>
              {/* Top Banner Notice - Screen Only */}
              <div className="mb-4 bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-2 print:hidden">
                <div>
                  <span className="font-semibold text-blue-900">Challan Number: </span>
                  <span className="font-bold text-blue-700">{challan.challanNumber}</span>
                  <span className="mx-3 text-gray-400">|</span>
                  <span className="font-semibold text-blue-900">Status: </span>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    challan.challanStatus === 'Paid' || challan.challanStatus === 'Verified' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-amber-100 text-amber-800'
                  }`}>
                    {challan.challanStatus}
                  </span>
                </div>
                <div className="text-xs text-gray-500">
                  Click "Print / Save PDF" to generate copy for bank submission.
                </div>
              </div>

              {/* 3-COPY CHALLAN GRID */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 print:grid-cols-3 print:gap-2 text-xs">
                {["BANK COPY", "INSTITUTE COPY", "STUDENT COPY"].map((copyTitle, idx) => (
                  <div
                    key={idx}
                    className="border-2 border-dashed border-gray-400 print:border-gray-800 rounded-xl p-4 bg-white flex flex-col justify-between relative shadow-xs print:shadow-none print:rounded-none"
                  >
                    {/* Watermark / Copy Badge */}
                    <div className="bg-blue-900 text-white text-center py-1 font-bold text-xs rounded-md uppercase tracking-wider mb-3 print:bg-black print:text-white">
                      {copyTitle}
                    </div>

                    {/* Institution Header */}
                    <div className="text-center border-b pb-2 mb-3">
                      <h3 className="font-extrabold text-sm uppercase tracking-wide text-blue-950 print:text-black">
                        ADMISSION MANAGEMENT SYSTEM
                      </h3>
                      <p className="text-[10px] text-gray-600 print:text-black">
                        Official Fee Payment Voucher
                      </p>
                      <p className="text-[10px] font-semibold text-gray-800 mt-0.5 print:text-black">
                        Authorized Bank Branch Deposit
                      </p>
                    </div>

                    {/* Metadata Box */}
                    <div className="bg-gray-50 print:bg-white border rounded p-2 mb-3 space-y-1">
                      <div className="flex justify-between">
                        <span className="text-gray-600 print:text-black font-medium">Challan No:</span>
                        <span className="font-bold text-blue-900 print:text-black">{challan.challanNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 print:text-black font-medium">App ID:</span>
                        <span className="font-bold text-gray-900 print:text-black">{challan.applicationId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 print:text-black font-medium">Issue Date:</span>
                        <span>{new Date(challan.issueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600 print:text-black font-medium">Due Date:</span>
                        <span className="font-bold text-red-600 print:text-black">
                          {new Date(challan.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    {/* Student Info */}
                    <div className="border-b pb-2 mb-3 space-y-1">
                      <div>
                        <span className="text-gray-500 print:text-black font-medium">Student Name:</span>
                        <div className="font-bold text-gray-900 print:text-black truncate">
                          {challan.studentName}
                        </div>
                      </div>
                      {challan.fatherName && (
                        <div>
                          <span className="text-gray-500 print:text-black font-medium">Father's Name:</span>
                          <div className="font-medium text-gray-800 print:text-black truncate">
                            {challan.fatherName}
                          </div>
                        </div>
                      )}
                      <div>
                        <span className="text-gray-500 print:text-black font-medium">Program Applied:</span>
                        <div className="font-bold text-blue-800 print:text-black truncate">
                          {challan.program}
                        </div>
                      </div>
                    </div>

                    {/* Fee Table */}
                    <div className="mb-3">
                      <table className="w-full border-collapse border border-gray-300 text-[11px]">
                        <thead>
                          <tr className="bg-gray-100 print:bg-gray-200">
                            <th className="border border-gray-300 p-1 text-left">Fee Head</th>
                            <th className="border border-gray-300 p-1 text-right">Amount</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr>
                            <td className="border border-gray-300 p-1">Admission Fee</td>
                            <td className="border border-gray-300 p-1 text-right">
                              Rs. {challan.feeBreakdown?.admissionFee?.toLocaleString() || 0}
                            </td>
                          </tr>
                          <tr>
                            <td className="border border-gray-300 p-1">Processing Fee</td>
                            <td className="border border-gray-300 p-1 text-right">
                              Rs. {challan.feeBreakdown?.processingFee?.toLocaleString() || 500}
                            </td>
                          </tr>
                          <tr className="font-bold bg-gray-50 print:bg-white">
                            <td className="border border-gray-300 p-1">Total Payable</td>
                            <td className="border border-gray-300 p-1 text-right text-blue-900 print:text-black">
                              Rs. {challan.feeBreakdown?.totalAmount?.toLocaleString() || 0}
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>

                    {/* Bank Instructions */}
                    <div className="text-[9px] text-gray-600 print:text-black mb-4 bg-gray-50 print:bg-white p-1.5 rounded border border-gray-200">
                      <p className="font-bold mb-0.5 text-gray-700 print:text-black">Instructions:</p>
                      <ul className="list-disc pl-3 space-y-0.5">
                        {challan.bankInstructions?.slice(0, 3).map((inst, idx) => (
                          <li key={idx}>{inst}</li>
                        ))}
                      </ul>
                    </div>

                    {/* Signature & Stamp Placeholders */}
                    <div className="pt-6 border-t border-gray-300 grid grid-cols-2 gap-2 text-center text-[9px]">
                      <div>
                        <div className="border-b border-gray-400 mb-1 h-6"></div>
                        <span className="text-gray-600 print:text-black">Depositor Signature</span>
                      </div>
                      <div>
                        <div className="border-b border-gray-400 mb-1 h-6"></div>
                        <span className="text-gray-600 print:text-black">Bank Stamp & Officer</span>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          ) : null}
        </div>

        {/* Footer Actions - Screen Only */}
        <div className="bg-gray-100 px-6 py-3 flex justify-between items-center print:hidden border-t">
          <span className="text-xs text-gray-500">
            Note: Non-refundable fee. Deposit within 7 calendar days.
          </span>
          <button
            onClick={onClose}
            className="bg-gray-700 hover:bg-gray-800 text-white px-5 py-2 rounded-lg text-sm font-semibold transition cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
}
