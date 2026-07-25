import React, { useState } from "react";
import Swal from "sweetalert2";
import API from "../../services/api";
import AdminLayout from "../../components/admin/AdminLayout";
import { FaBookOpen, FaPlusCircle } from "react-icons/fa";

export default function AddCourse() {
  const [formData, setFormData] = useState({
    courseName: "",
    duration: "",
    totalSeats: "",
    eligibility: "",
    fee: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/courses", formData);

      Swal.fire({
        icon: "success",
        title: "Course Added",
        text: `New program "${formData.courseName}" created successfully!`,
        timer: 1500,
        showConfirmButton: false,
      });

      setFormData({
        courseName: "",
        duration: "",
        totalSeats: "",
        eligibility: "",
        fee: "",
        description: "",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Creation Failed",
        text: err.response?.data?.message || "Unable to add course",
      });
    }
  };

  return (
    <AdminLayout>
      <div className="max-w-4xl space-y-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6"
        >
          <div className="border-b border-slate-100 pb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg font-bold">
              <FaBookOpen />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Add New Academic Program
              </h1>
              <p className="text-xs text-slate-500">
                Define course details, available seats, eligibility, and fee structure
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Course / Program Name
              </label>
              <input
                type="text"
                name="courseName"
                value={formData.courseName}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                placeholder="BS Computer Science"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Duration (Years / Semesters)
              </label>
              <input
                type="text"
                name="duration"
                value={formData.duration}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                placeholder="4 Years (8 Semesters)"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Total Seat Capacity
              </label>
              <input
                type="number"
                name="totalSeats"
                value={formData.totalSeats}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                placeholder="100"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Per Semester Fee (Rs.)
              </label>
              <input
                type="number"
                name="fee"
                value={formData.fee}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                placeholder="120000"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Eligibility Requirement
              </label>
              <input
                type="text"
                name="eligibility"
                value={formData.eligibility}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                placeholder="FSc Pre-Engineering / ICS / A-Levels (Min 50% Marks)"
                required
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Program Overview & Curriculum Summary
              </label>
              <textarea
                rows="4"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                placeholder="Enter detailed course objectives, career prospects, and program syllabus summary..."
                required
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-3 rounded-xl text-xs sm:text-sm flex items-center gap-2 transition cursor-pointer shadow-md"
            >
              <FaPlusCircle /> Publish Course Offering
            </button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
}