import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import Swal from "sweetalert2";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { FaUniversity, FaUser, FaEnvelope, FaPhone, FaLock, FaArrowRight, FaCheckCircle } from "react-icons/fa";

export default function Register() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get("redirect");
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Information",
        text: "Please fill in all required fields (Full Name, Email, and Password).",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/register", formData);

      login(res.data.user, res.data.token);

      await Swal.fire({
        icon: "success",
        title: "Registration Successful",
        text: `Welcome to AMS Portal, ${res.data.user.name}`,
        timer: 1500,
        showConfirmButton: false,
      });

      const userRole = res.data.user.role;

      if (userRole === "superadmin") {
        navigate("/admin");
      } else if (userRole === "officer") {
        navigate("/officer");
      } else {
        if (redirectTarget && redirectTarget.startsWith("/student")) {
          navigate(redirectTarget);
        } else {
          navigate("/student");
        }
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Registration Failed",
        text: err.response?.data?.message || "Unable to register account. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-emerald-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-lg relative z-10">
        {/* Top Institutional Branding */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold text-2xl shadow-lg group-hover:scale-105 transition">
              <FaUniversity />
            </div>
            <div className="text-left">
              <span className="text-xs uppercase tracking-widest font-extrabold text-emerald-400 block">
                Admission Portal
              </span>
              <span className="text-xl font-bold text-white tracking-wide">
                AMS University
              </span>
            </div>
          </Link>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-slate-100 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              New Student Registration
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Create an account to start your online admission application
            </p>
          </div>

          {redirectTarget && (
            <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
              <span>🚀 Account creation will proceed directly to your admission application.</span>
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Student Name
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FaUser />
                </div>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Muhammad Ali"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FaEnvelope />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="student@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Phone Number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FaPhone />
                </div>
                <input
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="0300-1234567"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                Account Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FaLock />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a strong password"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-600 focus:border-transparent transition bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 rounded-xl transition cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm disabled:opacity-50 mt-2"
            >
              {loading ? "Creating Account..." : "Create Student Account"} <FaArrowRight className="text-xs" />
            </button>
          </form>

          {/* Quick Document Checklist Box */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
              Next Step: Online Form Application
            </h4>
            <div className="grid grid-cols-2 gap-1.5 text-slate-600 text-[11px]">
              <span className="flex items-center gap-1"><FaCheckCircle className="text-emerald-500" /> CNIC / B-Form</span>
              <span className="flex items-center gap-1"><FaCheckCircle className="text-emerald-500" /> Matric / Inter Marks</span>
              <span className="flex items-center gap-1"><FaCheckCircle className="text-emerald-500" /> Passport Photo</span>
              <span className="flex items-center gap-1"><FaCheckCircle className="text-emerald-500" /> Fee Challan Print</span>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-600">
              Already have an account?{" "}
              <Link
                to={redirectTarget ? `/login?redirect=${encodeURIComponent(redirectTarget)}` : "/login"}
                className="text-blue-600 font-bold hover:underline"
              >
                Log In Here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}