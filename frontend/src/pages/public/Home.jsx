import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../../components/Student/StudentNavbar";
import Footer from "../../components/Student/StudentFooter";
import hero from "../../assets/hero.jpg";
import Stats from "../../components/common/Stats";
import Notifications from "../../components/common/Notifications";
import WhyChooseUs from "../../components/common/WhyChooseUs";
import ContactSection from "../../components/ContactSection";
import AuthGateModal from "../../components/common/AuthGateModal";
import { useAuth } from "../../context/AuthContext";
import { FaGraduationCap, FaAward, FaFileInvoice, FaArrowRight, FaCheckCircle } from "react-icons/fa";

function Home() {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleApplyClick = () => {
    if (isAuthenticated) {
      navigate("/student/apply");
    } else {
      setIsAuthModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="relative bg-slate-900 text-white overflow-hidden py-16 lg:py-24 border-b border-slate-800">
        {/* Decorative Background Accent */}
        <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/60 border border-blue-700/60 text-blue-300 text-xs font-bold uppercase tracking-wider">
              <FaAward className="text-yellow-400" /> Academic Admissions Open Session 2026–2027
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight">
              Empowering Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-yellow-400">Academic Journey</span> With Digital Precision
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Official institutional portal for University Admissions. Submit your applications online, track real-time merit status, download 3-copy bank fee challans, and receive direct notifications.
            </p>

            {/* Quick Feature Pill Tags */}
            <div className="flex flex-wrap gap-3 text-xs font-semibold text-slate-300 pt-2">
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <FaCheckCircle className="text-emerald-400" /> HEC Recognized Programs
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <FaFileInvoice className="text-purple-400" /> Instant Fee Challan
              </span>
              <span className="flex items-center gap-1.5 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700">
                <FaGraduationCap className="text-yellow-400" /> Online Merit Calculation
              </span>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <button
                onClick={handleApplyClick}
                className="bg-yellow-400 hover:bg-yellow-300 text-slate-950 px-8 py-4 rounded-2xl font-extrabold text-base flex items-center gap-3 transition cursor-pointer shadow-lg hover:shadow-xl hover:-translate-y-0.5"
              >
                Apply Online Now <FaArrowRight className="text-sm" />
              </button>

              <a
                href="#features"
                className="border-2 border-slate-700 hover:border-slate-500 text-white px-7 py-3.5 rounded-2xl font-bold text-base hover:bg-slate-800 transition flex items-center gap-2"
              >
                View Programs
              </a>
            </div>
          </div>

          {/* Hero Right Image Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-600 to-yellow-400 blur-lg opacity-40"></div>
              <div className="relative bg-slate-800 rounded-3xl p-3 shadow-2xl border border-slate-700">
                <img
                  src={hero}
                  alt="University Campus Students"
                  className="w-full h-80 sm:h-96 object-cover rounded-2xl"
                />
                <div className="p-4 bg-slate-900/90 backdrop-blur-xs rounded-xl mt-3 text-xs flex justify-between items-center text-slate-300 border border-slate-800">
                  <div>
                    <span className="font-bold text-white block">Admissions Cell</span>
                    <span>24/7 Digital Portal Active</span>
                  </div>
                  <span className="bg-emerald-500/20 text-emerald-400 font-bold px-2.5 py-1 rounded-full border border-emerald-500/30">
                    Active Session
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* STATS & NOTIFICATIONS SECTIONS */}
      <Stats />
      <Notifications />
      <WhyChooseUs />
      <ContactSection />
      
      <Footer />

      {/* AUTH GATEWAY MODAL */}
      <AuthGateModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        targetPath="/student/apply"
      />
    </div>
  );
}

export default Home;