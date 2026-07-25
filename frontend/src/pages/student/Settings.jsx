import React, { useState } from "react";
import API from "../../services/api";
import StudentLayout from "../../components/Student/StudentLayout";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { FaLock, FaKey, FaSignOutAlt, FaShieldAlt } from "react-icons/fa";

export default function Settings() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const changePassword = async (e) => {
    e.preventDefault();

    if (!formData.currentPassword || !formData.newPassword || !formData.confirmPassword) {
      Swal.fire("Missing Fields", "Please fill in all password fields", "warning");
      return;
    }

    if (formData.newPassword !== formData.confirmPassword) {
      Swal.fire("Password Mismatch", "New passwords do not match", "error");
      return;
    }

    try {
      await API.post("/auth/change-password", {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });

      Swal.fire("Success", "Account password updated successfully", "success");
      setFormData({ currentPassword: "", newPassword: "", confirmPassword: "" });
    } catch (error) {
      Swal.fire(
        "Password Update Error",
        error.response?.data?.message || "Unable to change password",
        "error"
      );
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <StudentLayout>
      <div className="max-w-2xl space-y-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="border-b border-slate-100 pb-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-lg font-bold">
              <FaShieldAlt />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-slate-900">
                Security & Account Settings
              </h1>
              <p className="text-xs text-slate-500">
                Update your account password and security credentials
              </p>
            </div>
          </div>

          <form onSubmit={changePassword} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Current Password
              </label>
              <div className="relative">
                <FaKey className="absolute left-3.5 top-3.5 text-slate-400 text-xs" />
                <input
                  type="password"
                  name="currentPassword"
                  value={formData.currentPassword}
                  onChange={handleChange}
                  placeholder="Enter current password"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                New Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-3.5 text-slate-400 text-xs" />
                <input
                  type="password"
                  name="newPassword"
                  value={formData.newPassword}
                  onChange={handleChange}
                  placeholder="Enter new password"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Confirm New Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3.5 top-3.5 text-slate-400 text-xs" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder="Re-enter new password"
                  className="w-full pl-10 pr-4 py-2.5 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition"
                />
              </div>
            </div>

            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl text-xs font-bold transition shadow-sm cursor-pointer"
            >
              Update Password
            </button>
          </form>

          <hr className="border-slate-100" />

          <div className="flex justify-between items-center pt-2">
            <div>
              <p className="font-bold text-slate-800 text-xs">Sign Out of Session</p>
              <p className="text-[11px] text-slate-500">Safely log out of your student portal</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 transition cursor-pointer"
            >
              <FaSignOutAlt /> Log Out
            </button>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}