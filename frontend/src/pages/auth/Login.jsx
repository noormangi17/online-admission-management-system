import { useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import Swal from "sweetalert2";
import API from "../../services/api";
import { useAuth } from "../../context/AuthContext";
import { FaUniversity, FaEnvelope, FaLock, FaEye, FaEyeSlash, FaArrowRight } from "react-icons/fa";

export default function Login() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectTarget = searchParams.get("redirect");
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      Swal.fire({
        icon: "warning",
        title: "Missing Credentials",
        text: "Please enter your email and password to log in.",
      });
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", formData);

      login(res.data.user, res.data.token);

      await Swal.fire({
        icon: "success",
        title: "Login Successful",
        text: `Welcome back, ${res.data.user.name}`,
        timer: 1200,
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
      const msg = err.response?.data?.message || "Invalid email or password. Please try again.";
      const isDeactivated = msg.toLowerCase().includes("deactivated");

      Swal.fire({
        icon: isDeactivated ? "warning" : "error",
        title: isDeactivated ? "Account Deactivated" : "Login Failed",
        text: msg,
        confirmButtonColor: isDeactivated ? "#f59e0b" : "#2563eb",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Background Subtle Gradient Glows */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        {/* Top Institutional Logo Branding */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center font-bold text-2xl shadow-lg group-hover:scale-105 transition">
              <FaUniversity />
            </div>
            <div className="text-left">
              <span className="text-xs uppercase tracking-widest font-extrabold text-blue-400 block">
                Admission Portal
              </span>
              <span className="text-xl font-bold text-white tracking-wide">
                AMS University
              </span>
            </div>
          </Link>
        </div>

        {/* Card Box */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 sm:p-10 border border-slate-100 space-y-6">
          <div className="text-center">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Welcome Back
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Log in to manage your online admission applications
            </p>
          </div>

          {redirectTarget && (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 px-4 py-3 rounded-2xl text-xs font-semibold flex items-center gap-2">
              <span>🔒 You will be redirected to complete your application after logging in.</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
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
                  placeholder="student@university.edu"
                  className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition bg-slate-50 focus:bg-white"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                  Password
                </label>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <FaLock />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-11 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition bg-slate-50 focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 text-sm cursor-pointer"
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition cursor-pointer shadow-md hover:shadow-lg flex items-center justify-center gap-2 text-sm disabled:opacity-50 mt-2"
            >
              {loading ? "Signing In..." : "Log In to Account"} <FaArrowRight className="text-xs" />
            </button>
          </form>

          <div className="pt-4 border-t border-slate-100 text-center">
            <p className="text-xs text-slate-600">
              New Applicant?{" "}
              <Link
                to={redirectTarget ? `/register?redirect=${encodeURIComponent(redirectTarget)}` : "/register"}
                className="text-blue-600 font-bold hover:underline"
              >
                Register a New Account
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}