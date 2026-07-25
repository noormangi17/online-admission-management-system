import React from "react";
import { FaLaptop, FaUserShield, FaClock, FaGraduationCap } from "react-icons/fa";

const features = [
  {
    icon: <FaLaptop className="text-2xl text-blue-600" />,
    title: "100% Paperless Admission",
    description: "Submit personal details, academic marksheets, and document uploads entirely online from any device."
  },
  {
    icon: <FaUserShield className="text-2xl text-emerald-600" />,
    title: "Secure Verification",
    description: "Multi-level verification by university admission officers ensuring data confidentiality and authenticity."
  },
  {
    icon: <FaClock className="text-2xl text-purple-600" />,
    title: "Real-Time Tracking",
    description: "Instant status updates on document verification, fee payment status, and merit list placement."
  },
  {
    icon: <FaGraduationCap className="text-2xl text-amber-500" />,
    title: "Printable Fee Challan",
    description: "Generate official 3-copy bank deposit challans (Bank, Institute, Student copy) upon form submission."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="features" className="py-20 bg-slate-900 text-white relative overflow-hidden border-b border-slate-800">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-400">
            Digital Portal Advantages
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Why Choose Our Admission Portal?
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Engineered to streamline institutional enrollment, eliminate long queues, and ensure transparent merit processing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {features.map((item, index) => (
            <div
              key={index}
              className="bg-slate-800/80 rounded-2xl p-6 border border-slate-700/80 shadow-lg hover:border-blue-500/50 hover:bg-slate-800 hover:-translate-y-1 transition duration-300 space-y-4"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center">
                {item.icon}
              </div>

              <h3 className="text-lg font-extrabold text-white">
                {item.title}
              </h3>

              <p className="text-xs text-slate-300 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}