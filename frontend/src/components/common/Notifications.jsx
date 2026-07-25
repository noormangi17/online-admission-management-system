import React from "react";
import { FaBell, FaClipboardList, FaCalendarAlt, FaEnvelopeOpenText } from "react-icons/fa";

const notifications = [
  {
    icon: <FaClipboardList className="text-xl text-blue-600" />,
    title: "Application Deadline Session 2026",
    detail: "Online admission applications close on August 15, 2026. Submit before midnight.",
    time: "Latest Update",
  },
  {
    icon: <FaCalendarAlt className="text-xl text-emerald-600" />,
    title: "1st Merit List Announcement",
    detail: "Provisional 1st Merit List for BS Computer Science will be published on August 20.",
    time: "Scheduled",
  },
  {
    icon: <FaEnvelopeOpenText className="text-xl text-amber-500" />,
    title: "Fee Challan Payment Deadline",
    detail: "Admitted candidates must deposit 1st semester fee within 7 days of merit list publication.",
    time: "Notice",
  },
];

export default function Notifications() {
  return (
    <section id="notifications" className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-12 border-b border-slate-100 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-ping"></span>
              <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600">
                Official Announcements
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Admissions & Merit Notifications
            </h2>
          </div>

          <div className="bg-slate-50 border border-slate-200/80 px-4 py-2 rounded-2xl flex items-center gap-3">
            <FaBell className="text-blue-600 text-lg" />
            <span className="text-xs font-bold text-slate-700">3 Active Notices</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notifications.map((item, index) => (
            <div
              key={index}
              className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md hover:bg-white transition space-y-3"
            >
              <div className="flex justify-between items-center">
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shadow-xs">
                  {item.icon}
                </div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                  {item.time}
                </span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                {item.title}
              </h3>

              <p className="text-xs text-slate-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
