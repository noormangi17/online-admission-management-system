import React from "react";
import { FaUserGraduate, FaUniversity, FaChalkboardTeacher, FaAward } from "react-icons/fa";

function Stats() {
  const stats = [
    {
      icon: <FaUserGraduate className="text-2xl text-blue-600" />,
      number: "25,000+",
      title: "Enrolled Students",
      desc: "Across Undergraduate & Postgrad degrees",
    },
    {
      icon: <FaUniversity className="text-2xl text-indigo-600" />,
      number: "120+",
      title: "Academic Programs",
      desc: "Engineering, Computing, Business & Sciences",
    },
    {
      icon: <FaChalkboardTeacher className="text-2xl text-purple-600" />,
      number: "650+",
      title: "Expert Faculty",
      desc: "PhD scholars and industry practitioners",
    },
    {
      icon: <FaAward className="text-2xl text-amber-500" />,
      number: "98.4%",
      title: "Graduate Placement Rate",
      desc: "Employment within 6 months of graduation",
    },
  ];

  return (
    <section className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600">
            Institutional Excellence
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Achievements & Statistics
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Empowering students with top-tier academic standards, state-of-the-art research labs, and transparent admission management.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-md hover:-translate-y-1 transition duration-300 space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center">
                {item.icon}
              </div>

              <div>
                <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  {item.number}
                </h3>
                <p className="text-sm font-bold text-slate-800 mt-1">
                  {item.title}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Stats;