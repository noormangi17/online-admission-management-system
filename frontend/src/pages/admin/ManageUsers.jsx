import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import API from "../../services/api";
import AdminLayout from "../../components/admin/AdminLayout";
import { FaUsers, FaUserShield, FaUserGraduate, FaSearch, FaEdit, FaTrash, FaCheck, FaTimes, FaBan, FaCheckCircle } from "react-icons/fa";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [editingUser, setEditingUser] = useState(null);
  const [roleInput, setRoleInput] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    let data = [...users];

    if (search) {
      const value = search.toLowerCase();
      data = data.filter(
        (u) =>
          u.name?.toLowerCase().includes(value) ||
          u.email?.toLowerCase().includes(value)
      );
    }

    if (roleFilter) {
      data = data.filter((u) => u.role === roleFilter);
    }

    setFilteredUsers(data);
  }, [search, roleFilter, users]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/users");
      if (res.data && res.data.users) {
        setUsers(res.data.users);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateRole = async (userId) => {
    try {
      await API.put(`/users/${userId}`, { role: roleInput });
      Swal.fire({
        icon: "success",
        title: "Role Updated",
        text: "User role privileges updated successfully.",
        timer: 1500,
        showConfirmButton: false,
      });
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Failed to update role", "error");
    }
  };

  const handleToggleActive = async (userId, userName, currentActiveStatus) => {
    const newStatus = !currentActiveStatus;
    const actionText = newStatus ? "Activate" : "Deactivate";

    const result = await Swal.fire({
      title: `${actionText} User Account?`,
      text: `Are you sure you want to ${actionText.toLowerCase()} user "${userName}"? ${
        !newStatus ? "The user will be blocked from logging in until reactivated." : ""
      }`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: newStatus ? "#10b981" : "#f59e0b",
      cancelButtonColor: "#64748b",
      confirmButtonText: `Yes, ${actionText}`,
    });

    if (!result.isConfirmed) return;

    try {
      await API.put(`/users/${userId}`, { isActive: newStatus });
      Swal.fire({
        icon: "success",
        title: `Account ${newStatus ? "Activated" : "Deactivated"}`,
        text: `User "${userName}" has been ${newStatus ? "activated" : "deactivated"}.`,
        timer: 1500,
        showConfirmButton: false,
      });
      fetchUsers();
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Failed to update account status", "error");
    }
  };

  const handleDeleteUser = async (userId, userName) => {
    const result = await Swal.fire({
      title: "Delete Account?",
      text: `Are you sure you want to permanently delete user "${userName}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Delete Account",
    });

    if (!result.isConfirmed) return;

    try {
      await API.delete(`/users/${userId}`);
      Swal.fire("Deleted!", "User account has been removed.", "success");
      fetchUsers();
    } catch (err) {
      Swal.fire("Error", err.response?.data?.message || "Failed to delete user", "error");
    }
  };

  return (
    <AdminLayout>
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Header & Controls */}
        <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <FaUsers className="text-purple-600" /> User Governance & Account Controls
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Manage student accounts, admission officers, role privileges, and active/deactivated status
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Bar */}
            <div className="relative">
              <FaSearch className="absolute left-3.5 top-3 text-slate-400 text-xs" />
              <input
                type="text"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 focus:bg-white transition w-56 sm:w-64"
              />
            </div>

            {/* Role Filter */}
            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="px-3 py-2 border border-slate-200 rounded-xl text-xs outline-none focus:ring-2 focus:ring-blue-600 bg-slate-50 font-semibold text-slate-700 cursor-pointer"
            >
              <option value="">All User Roles</option>
              <option value="student">Student</option>
              <option value="officer">Admission Officer</option>
              <option value="superadmin">Super Admin</option>
            </select>
          </div>
        </div>

        {/* Users Table */}
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-8 w-8 border-4 border-blue-600 border-t-transparent mx-auto"></div>
            <p className="text-xs text-slate-500 mt-2">Loading user directory...</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 font-bold uppercase tracking-wider border-b border-slate-200/80">
                <tr>
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Email Address</th>
                  <th className="px-6 py-4">Assigned Role</th>
                  <th className="px-6 py-4">Account Status</th>
                  <th className="px-6 py-4">Joined Date</th>
                  <th className="px-6 py-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-800">
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="text-center py-12 text-slate-500">
                      No user accounts found matching your search.
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((u) => {
                    const isUserActive = u.isActive !== false;
                    return (
                      <tr key={u._id} className="hover:bg-slate-50/80 transition">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center font-bold text-xs uppercase shadow-xs">
                              {u.name ? u.name.charAt(0) : "U"}
                            </div>
                            <span className="font-bold text-slate-900">{u.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-600">{u.email}</td>
                        <td className="px-6 py-4">
                          {editingUser === u._id ? (
                            <div className="flex items-center gap-1.5">
                              <select
                                value={roleInput}
                                onChange={(e) => setRoleInput(e.target.value)}
                                className="px-2 py-1 border border-slate-300 rounded text-xs"
                              >
                                <option value="student">Student</option>
                                <option value="officer">Officer</option>
                                <option value="superadmin">Superadmin</option>
                              </select>
                              <button
                                onClick={() => handleUpdateRole(u._id)}
                                className="bg-emerald-600 text-white p-1 rounded hover:bg-emerald-700 cursor-pointer"
                              >
                                <FaCheck />
                              </button>
                              <button
                                onClick={() => setEditingUser(null)}
                                className="bg-slate-400 text-white p-1 rounded hover:bg-slate-500 cursor-pointer"
                              >
                                <FaTimes />
                              </button>
                            </div>
                          ) : (
                            <span
                              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                                u.role === "superadmin"
                                  ? "bg-purple-100 text-purple-800"
                                  : u.role === "officer"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {u.role === "superadmin" && <FaUserShield className="text-[10px]" />}
                              {u.role === "student" && <FaUserGraduate className="text-[10px]" />}
                              {u.role}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase ${
                              isUserActive
                                ? "bg-emerald-100 text-emerald-800"
                                : "bg-red-100 text-red-800"
                            }`}
                          >
                            {isUserActive ? "Active" : "Deactivated"}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-slate-500">
                          {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : "N/A"}
                        </td>
                        <td className="px-6 py-4 text-center">
                          <div className="flex gap-2 justify-center">
                            {/* Activate / Deactivate Toggle Button */}
                            <button
                              onClick={() => handleToggleActive(u._id, u.name, isUserActive)}
                              className={`px-2.5 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer transition ${
                                isUserActive
                                  ? "bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-200/60"
                                  : "bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/60"
                              }`}
                            >
                              {isUserActive ? <FaBan /> : <FaCheckCircle />}
                              {isUserActive ? "Deactivate" : "Activate"}
                            </button>

                            <button
                              onClick={() => {
                                setEditingUser(u._id);
                                setRoleInput(u.role);
                              }}
                              className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-2.5 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <FaEdit /> Role
                            </button>

                            <button
                              onClick={() => handleDeleteUser(u._id, u.name)}
                              className="bg-red-50 hover:bg-red-100 text-red-600 px-2.5 py-1.5 rounded-lg font-bold text-[11px] flex items-center gap-1 cursor-pointer"
                            >
                              <FaTrash /> Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}