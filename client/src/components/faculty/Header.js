import React from "react";
import { Avatar } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/login/facultylogin");
  };

  return (
    <div className="flex justify-between items-center px-6 py-3 border-b border-white/[0.06] bg-[#0d0f14]/80 backdrop-blur-sm">
      {/* Brand */}
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md shadow-indigo-500/20">
          <svg
            className="w-3.5 h-3.5 text-white"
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
        <div className="leading-none">
          <span className="text-white font-bold text-sm tracking-wide">
            CMS
          </span>
          <span className="text-white/20 text-[10px] block tracking-widest uppercase">
            Faculty
          </span>
        </div>
      </div>

      {/* Portal label */}
      <p className="text-white/30 text-xs font-medium tracking-widest uppercase hidden sm:block">
        Faculty Portal
      </p>

      {/* User controls */}
      <div className="flex items-center gap-3">
        <div className="hidden sm:flex flex-col items-end">
          <p className="text-white/80 text-sm font-semibold leading-none">
            {user.result.name.split(" ")[0]}
          </p>
          <p className="text-white/30 text-[10px] mt-0.5">
            {user.result.designation || "Faculty"}
          </p>
        </div>

        <div className="relative">
          <Avatar
            src={user.result.avatar}
            alt={user.result.name.charAt(0)}
            sx={{ width: 32, height: 32, borderRadius: "10px" }}
            className="border-2 border-indigo-500/40"
          />
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0d0f14]" />
        </div>

        <button
          onClick={logout}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white/40 border border-white/[0.08] bg-white/[0.03]
            hover:text-indigo-400 hover:border-indigo-500/30 hover:bg-indigo-500/[0.07]
            transition-all duration-200 text-xs font-semibold"
        >
          <LogoutIcon style={{ fontSize: 14 }} />
          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Header;
