import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { signin } from "../../../redux/actions/adminActions";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../utils/Spinner";
import { facultySignIn } from "../../../redux/actions/facultyActions";

const FacultyLogin = () => {
  const [translate, setTranslate] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const store = useSelector((state) => state);
  const [error, setError] = useState({});

  useEffect(() => {
    setTimeout(() => {
      setTranslate(true);
    }, 200);
  }, []);

  useEffect(() => {
    if (store.errors) {
      setError(store.errors);
    }
  }, [store.errors]);

  const login = (e) => {
    e.preventDefault();
    setLoading(true);
    dispatch(
      facultySignIn({ username: username, password: password }, navigate),
    );
  };

  useEffect(() => {
    if (store.errors) {
      setLoading(false);
      setUsername("");
      setPassword("");
    }
  }, [store.errors]);

  return (
    <div className="min-h-screen w-screen flex items-center justify-center relative overflow-hidden bg-[#0d0f14]">
      {/* Ambient background blobs */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-indigo-700/20 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-violet-700/20 rounded-full blur-[120px] translate-x-1/3 translate-y-1/3 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-indigo-500/10 rounded-full blur-[80px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Main card container */}
      <div className="relative z-10 flex flex-col lg:flex-row w-full max-w-4xl mx-4 rounded-3xl overflow-hidden shadow-2xl shadow-black/60">
        {/* ── Left info panel ── */}
        <div
          className={`relative flex flex-col justify-between bg-gradient-to-br from-indigo-400 via-violet-400 to-indigo-500 p-10 lg:w-[45%]
            transition-all duration-1000 ease-out
            ${translate ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-16"}`}
        >
          {/* Decorative circle */}
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/5 rounded-full border border-white/10" />
          <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-white/5 rounded-full border border-white/10" />

          {/* Logo / brand */}
          <div className="relative">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shadow-lg">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l9-5-9-5-9 5 9 5z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                  />
                </svg>
              </div>
              <span className="text-white/80 text-sm font-semibold tracking-widest uppercase">
                The Superior College
              </span>
            </div>

            <h1 className="text-4xl font-bold text-white leading-tight mb-3">
              Faculty
              <br />
              Portal
            </h1>
            <p className="text-indigo-200/80 text-sm leading-relaxed">
              Your dedicated workspace to manage courses, students, and academic
              records — all in one place.
            </p>
          </div>

          {/* Feature list */}
          <div className="relative space-y-4 my-8">
            {[
              {
                icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
                label: "Manage Assignments & Grades",
              },
              {
                icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
                label: "Track Student Attendance",
              },
              {
                icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
                label: "Schedule & Timetable Access",
              },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-4 h-4 text-indigo-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.8}
                      d={item.icon}
                    />
                  </svg>
                </div>
                <span className="text-indigo-100/75 text-sm">{item.label}</span>
              </div>
            ))}
          </div>

          {/* Footer note */}
          <p className="relative text-indigo-800/50 text-xs tracking-wider uppercase">
            Secure • Encrypted • Always Available
          </p>
        </div>

        {/* ── Right form panel ── */}
        <form
          onSubmit={login}
          className={`relative flex flex-col justify-center bg-[#13151c] border-t lg:border-t-0 lg:border-l border-white/5 p-10 lg:w-[55%] gap-6
            transition-all duration-1000 ease-out
            ${translate ? "opacity-100 translate-x-0" : "opacity-0 translate-x-16"}`}
        >
          {/* Header */}
          <div className="mb-2">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-indigo-400/70 mb-1">
              Staff Access
            </p>
            <h2 className="text-2xl font-bold text-white">
              Sign in to your account
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Enter your credentials to continue
            </p>
          </div>

          {/* Divider */}
          <div className="h-px w-full bg-gradient-to-r from-indigo-500/30 via-white/10 to-transparent" />

          {/* Username field */}
          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-widest uppercase text-white/40">
              Username
            </label>
            <div
              className="flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3
              focus-within:border-indigo-500/60 focus-within:bg-white/[0.07] focus-within:shadow-lg focus-within:shadow-indigo-500/10
              transition-all duration-300"
            >
              <svg
                className="w-4 h-4 text-white/25 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              <input
                onChange={(e) => setUsername(e.target.value)}
                value={username}
                type="text"
                required
                className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/20"
                placeholder="Enter your username"
              />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-2">
            <label className="text-xs font-semibold tracking-widest uppercase text-white/40">
              Password
            </label>
            <div
              className="flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3
              focus-within:border-indigo-500/60 focus-within:bg-white/[0.07] focus-within:shadow-lg focus-within:shadow-indigo-500/10
              transition-all duration-300"
            >
              <svg
                className="w-4 h-4 text-white/25 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
                type={showPassword ? "text" : "password"}
                className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-white/20"
                placeholder="Enter your password"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-white/30 hover:text-white/60 transition-colors duration-200 flex-shrink-0"
              >
                {showPassword ? (
                  <VisibilityIcon style={{ fontSize: 18 }} />
                ) : (
                  <VisibilityOffIcon style={{ fontSize: 18 }} />
                )}
              </button>
            </div>
          </div>

          {/* Error message */}
          {(error.usernameError || error.passwordError) && (
            <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/20 rounded-xl px-4 py-3">
              <svg
                className="w-4 h-4 text-rose-400 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-rose-400 text-sm">
                {error.usernameError || error.passwordError}
              </p>
            </div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl font-semibold text-sm text-white tracking-wide
              bg-gradient-to-r from-indigo-500 to-violet-500
              shadow-lg shadow-indigo-500/25
              hover:from-indigo-400 hover:to-violet-400 hover:shadow-indigo-500/40
              hover:scale-[1.02] active:scale-100
              transition-all duration-300 ease-out"
          >
            Sign In to Portal
          </button>

          {/* Spinner */}
          {loading && (
            <div className="flex justify-center">
              <Spinner
                message="Logging In"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#fff"
              />
            </div>
          )}

          {/* Footer */}
          <p className="text-center text-white/20 text-xs tracking-wider mt-2">
            © {new Date().getFullYear()} The Superior Group of Colleges
          </p>
        </form>
      </div>
    </div>
  );
};

export default FacultyLogin;
