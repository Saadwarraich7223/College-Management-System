import React, { useEffect, useState, useRef } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import HomeIcon from "@mui/icons-material/Home";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import EngineeringIcon from "@mui/icons-material/Engineering";
import AddIcon from "@mui/icons-material/Add";
import BoyIcon from "@mui/icons-material/Boy";
import DeleteIcon from "@mui/icons-material/Delete";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useDispatch } from "react-redux";
import decode from "jwt-decode";

// Tailwind classes
const isNotActiveStyle =
  "flex items-center px-4 gap-3 text-white/40 hover:text-white hover:bg-white/[0.05] transition-all duration-200 ease-in-out capitalize py-2.5 rounded-xl mx-2 text-sm font-medium";
const isActiveStyle =
  "flex items-center px-4 gap-3 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 transition-all duration-200 ease-in-out capitalize py-2.5 rounded-xl mx-2 text-sm font-semibold";

// Section label component
const SectionLabel = ({ label }) => (
  <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/20 px-6 pt-5 pb-1">
    {label}
  </p>
);

const Sidebar = () => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const scrollRef = useRef(null);

  const logout = () => {
    alert("OOPS! Your session expired. Please Login again");
    dispatch({ type: "LOGOUT" });
    navigate("/login/adminLogin");
  };

  // Check token expiry on mount
  useEffect(() => {
    const token = user?.token;
    if (token) {
      const decodedToken = decode(token);
      if (decodedToken.exp * 1000 < new Date().getTime()) logout();
    }
    setUser(JSON.parse(localStorage.getItem("user")));
  }, [navigate]);

  // Scroll active link into view on route change
  useEffect(() => {
    const activeLink = scrollRef.current.querySelector(".active-link");
    if (activeLink) activeLink.scrollIntoView({ block: "nearest" });
  }, [location]);

  return (
    <div className="flex flex-col h-full py-4 bg-gray-900">
      {/* Brand mark */}
      <div className="flex items-center gap-3 px-6 py-4 mb-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/20 flex-shrink-0">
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
            Admin Panel
          </p>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-white/5 mx-4 mb-2" />

      {/* Nav scroll area */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto hide-scrollbar space-y-0.5 pb-4"
      >
        {/* General */}
        <SectionLabel label="General" />
        <NavLink
          to="/admin/home"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <HomeIcon style={{ fontSize: 17 }} />
          Dashboard
        </NavLink>
        <NavLink
          to="/admin/profile"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AssignmentIndIcon style={{ fontSize: 17 }} />
          Profile
        </NavLink>

        {/* Notices */}
        <SectionLabel label="Notices" />
        <NavLink
          to="/admin/createNotice"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Create Notice
        </NavLink>

        {/* Admins */}
        <SectionLabel label="Admins" />
        <NavLink
          to="/admin/addadmin"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Add Admin
        </NavLink>
        <NavLink
          to="/admin/deleteadmin"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <DeleteIcon style={{ fontSize: 17 }} className="text-rose-400/60" />
          Delete Admin
        </NavLink>

        {/* Departments */}
        <SectionLabel label="Departments" />
        <NavLink
          to="/admin/adddepartment"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Add Department
        </NavLink>
        <NavLink
          to="/admin/deletedepartment"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <DeleteIcon style={{ fontSize: 17 }} className="text-rose-400/60" />
          Delete Department
        </NavLink>

        {/* Faculty */}
        <SectionLabel label="Faculty" />
        <NavLink
          to="/admin/allfaculty"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <EngineeringIcon style={{ fontSize: 17 }} />
          All Faculty
        </NavLink>
        <NavLink
          to="/admin/addfaculty"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Add Faculty
        </NavLink>
        <NavLink
          to="/admin/deletefaculty"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <DeleteIcon style={{ fontSize: 17 }} className="text-rose-400/60" />
          Delete Faculty
        </NavLink>

        {/* Students */}
        <SectionLabel label="Students" />
        <NavLink
          to="/admin/allstudent"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <BoyIcon style={{ fontSize: 17 }} />
          All Students
        </NavLink>
        <NavLink
          to="/admin/addstudent"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Add Student
        </NavLink>
        <NavLink
          to="/admin/deletestudent"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <DeleteIcon style={{ fontSize: 17 }} className="text-rose-400/60" />
          Delete Student
        </NavLink>

        {/* Subjects */}
        <SectionLabel label="Subjects" />
        <NavLink
          to="/admin/allsubject"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <MenuBookIcon style={{ fontSize: 17 }} />
          All Subjects
        </NavLink>
        <NavLink
          to="/admin/addsubject"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <AddIcon style={{ fontSize: 17 }} />
          Add Subject
        </NavLink>
        <NavLink
          to="/admin/deletesubject"
          className={({ isActive }) =>
            `${isActive ? isActiveStyle + " active-link" : isNotActiveStyle}`
          }
        >
          <DeleteIcon style={{ fontSize: 17 }} className="text-rose-400/60" />
          Delete Subject
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
