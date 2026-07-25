import React, { useState } from "react";
import Sidebar from "./StudentSidebar";
import Topbar from "./StudentTopbar";

export default function StudentLayout({ title = "Student Portal", children }) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-slate-50 font-sans text-slate-900">
      <Sidebar
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          title={title}
          onToggleMobileSidebar={() => setIsMobileSidebarOpen((v) => !v)}
        />

        <main className="p-4 sm:p-6 lg:p-8 flex-1 overflow-x-hidden max-w-7xl">
          {children}
        </main>
      </div>
    </div>
  );
}