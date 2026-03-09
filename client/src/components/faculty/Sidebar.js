import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import EngineeringIcon from "@mui/icons-material/Engineering";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch } from "react-redux";
import decode from "jwt-decode";

const isNotActiveStyle =
  "flex items-center px-4 gap-3 text-white/40 hover:text-white hover:bg-white/[0.05] transition-all duration-200 ease-in-out capitalize py-2.5 rounded-xl mx-2 text-sm font-medium";
const isActiveStyle =
  "flex items-center px-4 gap-3 text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 transition-all duration-200 ease-in-out capitalize py-2.5 rounded-xl mx-2 text-sm font-semibold";

const SectionLabel = ({ label }) => (
  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/20 px-6 pt-5 pb-1">
    {label}
  </p>
);

const Sidebar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logout = () => {
    alert("OOPS! Your session expired. Please Login again");
    dispatch({ type: "LOGOUT" });
    navigate("/login/facultylogin");
  };

  useEffect(() => {
    const token = user?.token;
    if (token) {
      const decodedToken = decode(token);
      if (decodedToken.exp * 1000 < new Date().getTime()) logout();
    }
    setUser(JSON.parse(localStorage.getItem("faculty")));
  }, [navigate]);

  return (
    <div className="flex flex-col h-full py-4">
      {/* Brand mark */}
      <div className="flex items-center gap-3 px-6 py-4 mb-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 flex-shrink-0">
          <svg
            className="w-4 h-4 text-white"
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
        <div>
          <p className="text-white text-sm font-bold leading-none">
            The Superior College
          </p>
          <p className="text-white/30 text-[10px] tracking-wider uppercase mt-0.5">
            Faculty Panel
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/5 mx-4 mb-2" />

      {/* Nav scroll area */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 space-y-0.5 pb-4">
        {/* General */}
        <SectionLabel label="General" />
        <NavLink
          to="/faculty/home"
          className={({ isActive }) =>
            isActive ? isActiveStyle : isNotActiveStyle
          }
        >
          <HomeIcon style={{ fontSize: 17 }} />
          Dashboard
        </NavLink>
        <NavLink
          to="/faculty/profile"
          className={({ isActive }) =>
            isActive ? isActiveStyle : isNotActiveStyle
          }
        >
          <AssignmentIndIcon style={{ fontSize: 17 }} />
          Profile
        </NavLink>

        {/* Academics */}
        <SectionLabel label="Academics" />
        <NavLink
          to="/faculty/createtest"
          className={({ isActive }) =>
            isActive ? isActiveStyle : isNotActiveStyle
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Create Test
        </NavLink>
        <NavLink
          to="/faculty/uploadmarks"
          className={({ isActive }) =>
            isActive ? isActiveStyle : isNotActiveStyle
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Upload Marks
        </NavLink>

        {/* Attendance */}
        <SectionLabel label="Attendance" />
        <NavLink
          to="/faculty/markattendance"
          className={({ isActive }) =>
            isActive ? isActiveStyle : isNotActiveStyle
          }
        >
          <EngineeringIcon style={{ fontSize: 17 }} />
          Mark Attendance
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
