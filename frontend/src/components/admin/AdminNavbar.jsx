import React, { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../../services/api";
import { FaBell, FaRegEnvelope, FaUserShield, FaBars } from "react-icons/fa";

export default function AdminNavbar({ onToggleMobileSidebar }) {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  const user = JSON.parse(localStorage.getItem("user"));

  const fetchNotifications = async () => {
    try {
      const res = await API.get("/notifications");
      if (res.data && res.data.success) {
        setNotifications(res.data.notifications || []);
        setUnreadCount(res.data.unreadCount || 0);
      }
    } catch (e) {}
  };

  useEffect(() => {
    fetchNotifications();
    const iv = setInterval(fetchNotifications, 20000);
    return () => clearInterval(iv);
  }, []);

  useEffect(() => {
    const onClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setOpen(false);
    };
    window.addEventListener("click", onClick);
    return () => window.removeEventListener("click", onClick);
  }, []);

  const markAllRead = async () => {
    try {
      await API.put(`/notifications/read-all`);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
      setUnreadCount(0);
    } catch (e) {}
  };

  return (
    <header className="bg-white border-b border-slate-200/80 px-4 sm:px-8 py-4 flex justify-between items-center sticky top-0 z-30 shadow-xs">
      <div className="flex items-center gap-3">
        {/* Mobile Menu Toggle */}
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden text-slate-700 hover:text-blue-600 p-2 rounded-xl bg-slate-100 border border-slate-200 focus:outline-none cursor-pointer"
          aria-label="Toggle Mobile Menu"
        >
          <FaBars className="text-base" />
        </button>

        <div>
          <h2 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Super Admin Panel
          </h2>
          <p className="text-[10px] sm:text-xs text-slate-500 font-medium hidden sm:block">
            Institutional Governance & Admission Secretariat
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        {/* Notifications Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setOpen((v) => !v)}
            className="relative inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100 transition cursor-pointer"
          >
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[10px] font-extrabold leading-none text-white bg-red-500 rounded-full shadow-xs">
                {unreadCount}
              </span>
            )}
            <FaBell className="text-xs sm:text-sm text-slate-600" />
          </button>

          {open && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white text-slate-800 rounded-2xl shadow-2xl border border-slate-200 overflow-hidden z-50 animate-fadeIn">
              <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <FaBell className="text-yellow-400 text-sm" />
                  <strong className="text-xs uppercase tracking-wider">System Notifications</strong>
                </div>
                <button onClick={markAllRead} className="text-xs text-blue-400 hover:underline">
                  Mark all read
                </button>
              </div>

              <div className="max-h-72 overflow-y-auto p-2 divide-y divide-slate-100">
                {notifications.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-500">No notifications found</div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n._id}
                      className={`p-3 rounded-xl hover:bg-slate-50 transition cursor-pointer flex justify-between items-start text-xs ${
                        n.isRead ? "opacity-60" : "bg-blue-50/40"
                      }`}
                    >
                      <div className="flex gap-2.5">
                        <FaRegEnvelope className="text-blue-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-slate-900 leading-snug">{n.message}</p>
                          <span className="text-[10px] text-slate-400 block mt-1">
                            {timeAgo(n.createdAt)}
                          </span>
                        </div>
                      </div>
                      <Link
                        to="/admin/applications"
                        onClick={() => setOpen(false)}
                        className="text-[11px] font-bold text-blue-600 hover:underline shrink-0"
                      >
                        Open
                      </Link>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* User Info Badge */}
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 px-2.5 sm:px-3 py-1.5 rounded-xl">
          <div className="w-7 h-7 rounded-lg bg-slate-900 text-white flex items-center justify-center text-xs font-bold uppercase shrink-0">
            <FaUserShield className="text-yellow-400" />
          </div>
          <div className="hidden sm:block">
            <span className="font-bold text-slate-900 text-xs block leading-none truncate max-w-[100px]">
              {user?.name || "Super Admin"}
            </span>
            <span className="text-[9px] font-extrabold text-blue-600 uppercase tracking-wider block mt-0.5">
              System Admin
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function timeAgo(dateStr) {
  const d = new Date(dateStr);
  const diff = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diff < 60) return `${diff}s ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}