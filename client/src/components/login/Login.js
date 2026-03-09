import React from "react";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div
      className="h-screen w-screen flex justify-center items-center relative overflow-hidden"
      style={{
        backgroundImage: `url("https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "center",
        backgroundSize: "cover",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" />

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-12 px-6 w-full max-w-4xl">
        {/* Header */}
        <div className="text-center space-y-2">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-indigo-300/80">
            Welcome to
          </p>
          <h1
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight"
            style={{ textShadow: "0 2px 20px rgba(99,102,241,0.4)" }}
          >
            The Superior Group of Colleges
          </h1>
          <div className="mx-auto mt-2 h-px w-24 bg-gradient-to-r from-transparent via-indigo-400/60 to-transparent" />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-2xl">
          {/* Faculty Card */}
          <div
            className="group relative flex flex-col items-center justify-center gap-8 p-10 rounded-2xl overflow-hidden
              border border-white/10 shadow-2xl
              bg-white/5 backdrop-blur-xl
              hover:bg-white/10 hover:border-indigo-400/30 hover:shadow-indigo-500/20
              transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02]"
          >
            {/* Card background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/25 via-violet-600/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Icon */}
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500/30 to-violet-500/30 border border-indigo-400/20 flex items-center justify-center shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300">
              <svg
                className="w-8 h-8 text-indigo-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                />
              </svg>
            </div>

            {/* Text */}
            <div className="relative text-center space-y-1">
              <h2 className="text-2xl font-bold text-white tracking-wide">
                Faculty
              </h2>
              <p className="text-sm text-indigo-200/60 font-medium">
                Staff & Educators Portal
              </p>
            </div>

            {/* Button */}
            <Link
              type="button"
              to="/login/facultylogin"
              className="relative inline-flex items-center justify-center px-8 py-2.5 rounded-xl
                text-sm font-semibold text-white tracking-wide
                bg-gradient-to-r from-indigo-500 to-violet-500
                shadow-lg shadow-indigo-500/25
                hover:shadow-indigo-500/50 hover:from-indigo-400 hover:to-violet-400
                hover:scale-105 active:scale-100
                transition-all duration-300 ease-out"
            >
              Sign In
            </Link>
          </div>

          {/* Student Card */}
          <div
            className="group relative flex flex-col items-center justify-center gap-8 p-10 rounded-2xl overflow-hidden
              border border-white/10 shadow-2xl
              bg-white/5 backdrop-blur-xl
              hover:bg-white/10 hover:border-rose-400/30 hover:shadow-rose-500/20
              transition-all duration-500 ease-out hover:-translate-y-1 hover:scale-[1.02]"
          >
            {/* Card background gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-rose-600/25 via-orange-600/15 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Icon */}
            <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500/30 to-orange-500/30 border border-rose-400/20 flex items-center justify-center shadow-lg group-hover:shadow-rose-500/30 transition-all duration-300">
              <svg
                className="w-8 h-8 text-rose-200"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>

            {/* Text */}
            <div className="relative text-center space-y-1">
              <h2 className="text-2xl font-bold text-white tracking-wide">
                Student
              </h2>
              <p className="text-sm text-rose-200/60 font-medium">
                Learner Access Portal
              </p>
            </div>

            {/* Button */}
            <Link
              type="button"
              to="/login/studentlogin"
              className="relative inline-flex items-center justify-center px-8 py-2.5 rounded-xl
                text-sm font-semibold text-white tracking-wide
                bg-gradient-to-r from-rose-500 to-orange-400
                shadow-lg shadow-rose-500/25
                hover:shadow-rose-500/50 hover:from-rose-400 hover:to-orange-300
                hover:scale-105 active:scale-100
                transition-all duration-300 ease-out"
            >
              Sign In
            </Link>
          </div>
        </div>

        {/* Footer */}
        <p className="text-white/25 text-xs tracking-widest uppercase">
          © {new Date().getFullYear()} The Superior Group of Colleges (CTN)
        </p>
      </div>
    </div>
  );
};

export default Login;
