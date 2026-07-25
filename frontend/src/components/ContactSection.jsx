import React, { useState } from "react";
import Swal from "sweetalert2";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    Swal.fire({
      icon: "success",
      title: "Message Sent",
      text: "Thank you for contacting the Admission Office. We will get back to you shortly.",
      timer: 2000,
      showConfirmButton: false,
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <section id="contact" className="bg-slate-50 py-16 sm:py-20 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-2">
          <span className="text-xs uppercase font-extrabold tracking-widest text-blue-600">
            Admissions Desk
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Contact Admissions & Helpdesk
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Have questions regarding eligibility, document verification, or fee submission? Contact our admissions officer.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* Left Info Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-xl font-extrabold text-slate-900">
                Official Admission Office
              </h3>
              <p className="text-xs text-slate-500 mt-1">Directorate of Admissions & Student Affairs</p>
            </div>

            <div className="space-y-5 text-xs sm:text-sm text-slate-700">

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Campus Address</h4>
                  <p className="text-slate-600 leading-relaxed mt-0.5">
                    AMS University Secretariat <br />
                    Airport Road, Educational Sector <br />
                    Sindh, Pakistan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold shrink-0">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Telephone / Helpline</h4>
                  <p className="text-slate-600 font-semibold mt-0.5">
                    +92-71-5644000 (Ext. 104)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold shrink-0">
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Email Address</h4>
                  <p className="text-slate-600 font-semibold mt-0.5">
                    admissions@university.edu.pk
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  <FaClock />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Official Office Hours</h4>
                  <p className="text-slate-600 mt-0.5">
                    Monday – Friday: 09:00 AM – 05:00 PM
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Message Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm space-y-6">
            <div className="border-b border-slate-100 pb-4">
              <h3 className="text-xl font-extrabold text-slate-900">
                Send an Admission Inquiry
              </h3>
              <p className="text-xs text-slate-500 mt-1">Our support desk responds within 24 hours</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="student@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition bg-slate-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Inquiry Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Eligibility query for BS CS"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition bg-slate-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Message Details
                </label>
                <textarea
                  rows="4"
                  required
                  placeholder="Write your inquiry message here..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-xs sm:text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white transition bg-slate-50"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm"
              >
                <FaPaperPlane className="text-xs" /> Submit Inquiry Message
              </button>

            </form>

          </div>

        </div>

        {/* Embedded Map */}
        <div className="mt-12 rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm">
          <iframe
            title="University Location Map"
            src="https://www.google.com/maps?q=Sukkur%20IBA%20University&output=embed"
            width="100%"
            height="320"
            loading="lazy"
            className="border-0"
          ></iframe>
        </div>

      </div>
    </section>
  );
}