import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import API from "../../services/api";
import AdminLayout from "../../components/admin/AdminLayout";
import { FaBookOpen, FaPlusCircle, FaEdit, FaTrash } from "react-icons/fa";

export default function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const res = await API.get("/courses");
      setCourses(res.data.courses || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, courseName) => {
    const result = await Swal.fire({
      title: "Delete Course Offering?",
      text: `Are you sure you want to remove "${courseName}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete Course",
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/courses/${id}`);
      Swal.fire("Deleted!", "Course has been removed.", "success");
      fetchCourses();
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Failed to delete course", "error");
    }
  };

  return (
    <AdminLayout>
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <FaBookOpen className="text-blue-600" /> Manage Academic Programs
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Active university degree offerings, duration, seats, and fee structure
            </p>
          </div>

          <button
            onClick={() => navigate("/admin/add-course")}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition cursor-pointer shadow-sm"
          >
            <FaPlusCircle /> Add New Course
          </button>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent mx-auto"></div>
            <p className="text-xs text-slate-500 mt-2">Loading course catalog...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200/80">
                <tr>
                  <th className="px-6 py-4">Program Name</th>
                  <th className="px-6 py-4">Duration</th>
                  <th className="px-6 py-4">Fee / Sem</th>
                  <th className="px-6 py-4">Total Seats</th>
                  <th className="px-6 py-4">Available</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {courses.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="text-center py-12 text-slate-500">
                      No course offerings found. Click "Add New Course" to create one.
                    </td>
                  </tr>
                ) : (
                  courses.map((course) => (
                    <tr key={course._id} className="hover:bg-slate-50/80 transition">
                      <td className="px-6 py-4 font-bold text-slate-900">{course.courseName}</td>
                      <td className="px-6 py-4 text-slate-600">{course.duration}</td>
                      <td className="px-6 py-4 font-bold text-blue-700">Rs. {(course.fee || 0).toLocaleString()}</td>
                      <td className="px-6 py-4 text-slate-700 font-medium">{course.totalSeats}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">{course.availableSeats}</td>
                      <td className="px-6 py-4">
                        {course.isActive ? (
                          <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-emerald-100 text-emerald-800">
                            Active
                          </span>
                        ) : (
                          <span className="inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase bg-red-100 text-red-800">
                            Inactive
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        <div className="flex gap-2 justify-center">
                          <button
                            onClick={() => navigate(`/admin/edit-course/${course._id}`)}
                            className="bg-amber-500 hover:bg-amber-600 text-white px-3 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                          >
                            <FaEdit /> Edit
                          </button>
                          <button
                            onClick={() => handleDelete(course._id, course.courseName)}
                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                          >
                            <FaTrash /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}