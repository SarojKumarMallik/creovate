import { useState, type FormEvent } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Lock,
  Mail,
  ShieldCheck,
  User,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import companyLogo from "../../Asserts/creovate_new.png";

export default function Login() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const redirectTo =
    (location.state as { from?: { pathname?: string } })?.from?.pathname || "/";

  if (admin) {
    return <Navigate to={redirectTo} replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError("Please enter both your email address and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitting(true);
    const result = await login(cleanEmail, password);
    setSubmitting(false);

    if (result.ok) {
      navigate(redirectTo, { replace: true });
    } else {
      setError(result.message || "Invalid email or password.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-orange-100/60 flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-5xl rounded-2xl bg-white shadow-2xl shadow-slate-900/10 overflow-hidden grid grid-cols-1 lg:grid-cols-2 border border-slate-200/70">
        {/* Left Brand Panel */}
        <div className="relative hidden lg:flex flex-col justify-between bg-gradient-to-br from-orange-700 via-orange-600 to-slate-950 text-white p-10 overflow-hidden">
          {/* Subtle Decorative Rings */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 right-10 w-56 h-56 rounded-full bg-orange-400/15 blur-3xl pointer-events-none" />

          {/* Top Brand */}
          <div className="relative z-10 flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-lg shrink-0 p-1.5">
              <img
                src={companyLogo}
                alt="Creovate Technologies"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-lg font-extrabold tracking-wide leading-tight">
                CREOVATE
              </p>
              <p className="text-[11px] uppercase tracking-[0.2em] text-orange-100/80 font-medium">
                Admin Control Panel
              </p>
            </div>
          </div>

          {/* Center Copy */}
          <div className="relative z-10 space-y-5 my-8">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/20 text-[11px] font-bold tracking-[0.15em] uppercase text-orange-100">
              Build &middot; Scale &middot; Grow
            </span>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight">
              Every Project,
              <br />
              Expertly Managed.
            </h1>

            <p className="text-sm text-orange-50/85 leading-relaxed max-w-sm">
              Publish blog articles, organize categories, review client
              enquiries, and manage your digital presence from one unified
              dashboard.
            </p>

            {/* 3 Stat Tiles */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm p-3">
                <p className="text-base font-extrabold leading-tight">24/7</p>
                <p className="text-[11px] text-orange-100/80 mt-0.5">
                  Live Access
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm p-3">
                <p className="text-base font-extrabold leading-tight">All</p>
                <p className="text-[11px] text-orange-100/80 mt-0.5">
                  Core Modules
                </p>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 backdrop-blur-sm p-3">
                <p className="text-base font-extrabold leading-tight">1</p>
                <p className="text-[11px] text-orange-100/80 mt-0.5">
                  Unified Panel
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Security Pill */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-xs font-medium text-orange-50">
              <ShieldCheck className="w-4 h-4 text-orange-300" />
              Secure admin access only
            </span>
          </div>
        </div>

        {/* Right Sign-In Form Panel */}
        <div className="bg-white flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12">
          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-6">
            <img
              src={companyLogo}
              alt="Creovate Technologies"
              className="h-9 w-auto object-contain"
            />
          </div>

          {/* Avatar Badge */}
          <div className="flex flex-col items-center text-center mb-7">
            <div className="w-14 h-14 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center mb-4 shadow-sm">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white flex items-center justify-center shadow-md shadow-orange-500/30">
                <User className="w-5 h-5" />
              </div>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Welcome back
            </h2>
            <p className="text-sm text-slate-500 mt-1.5 max-w-xs">
              Sign in to manage blogs, categories, and client enquiries
            </p>
          </div>

          {/* Error Banner */}
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-sm text-red-700"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address (Admin)"
                aria-label="Email address"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15 transition-all"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                aria-label="Password"
                className="w-full rounded-xl border border-slate-200 bg-slate-50/60 pl-10 pr-11 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/15 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs sm:text-sm pt-0.5">
              <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-orange-600 focus:ring-orange-500"
                />
                Remember me
              </label>
              <span className="text-slate-400 text-xs">
                Env-managed credentials
              </span>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full mt-1 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-bold py-3.5 px-4 shadow-lg shadow-orange-500/25 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                <>
                  Sign in to dashboard
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-7 text-center text-xs text-slate-400">
            &copy; {new Date().getFullYear()} Creovate Technologies. All rights
            reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
