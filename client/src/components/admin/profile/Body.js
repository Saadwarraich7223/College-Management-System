import React from "react";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SecurityUpdateIcon from "@mui/icons-material/SecurityUpdate";
import { Avatar } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Body = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  const fields = [
    {
      label: "Full Name",
      value: user.result.name,
      icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
    },
    {
      label: "Email Address",
      value: user.result.email,
      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    },
    {
      label: "Username",
      value: user.result.username,
      icon: "M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z",
    },
    {
      label: "Department",
      value: user.result.department,
      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    },
    {
      label: "Date of Birth",
      value: user.result.dob,
      icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
    },
    {
      label: "Joining Year",
      value: user.result.joiningYear,
      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2",
    },
    {
      label: "Contact Number",
      value: user.result.contactNumber,
      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
    },
  ];

  return (
    <div className="relative z-10 max-w-4xl space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <AssignmentIndIcon
              style={{ fontSize: 16 }}
              className="text-emerald-400"
            />
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg leading-none">
              Profile
            </h1>
            <p className="text-white/40 text-xs mt-0.5">
              Your account information
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/admin/update")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white
            bg-gradient-to-r from-emerald-500 to-teal-500
            shadow-lg shadow-emerald-500/20
            hover:from-emerald-400 hover:to-teal-400 hover:shadow-emerald-500/30
            hover:scale-[1.02] active:scale-100
            transition-all duration-300"
        >
          <SecurityUpdateIcon style={{ fontSize: 16 }} />
          Update Profile
        </button>
      </div>

      {/* Profile card */}
      <div className="relative bg-gray-800 border border-white/[0.07] rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
        {/* Top gradient banner */}
        <div className="h-24 bg-gradient-to-r from-emerald-600/40 via-teal-600/30 to-transparent relative">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-800" />
        </div>

        {/* Avatar overlapping banner */}
        <div className="absolute top-10 left-8">
          <div className="p-1 rounded-full bg-gray-800 border-2 border-emerald-500/30 shadow-xl shadow-emerald-500/10">
            <Avatar src={user.result.avatar} sx={{ width: 72, height: 72 }} />
          </div>
        </div>

        {/* Name + role badge */}
        <div className="pt-6 px-8 pb-8 mt-2">
          <div className="flex items-center gap-3 mb-1 ml-[5.5rem]">
            <h2 className="text-white text-xl font-bold">{user.result.name}</h2>
            <span className="text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/20">
              Admin
            </span>
          </div>
          <p className="text-white/50 text-sm ml-[5.5rem] mb-8">
            {user.result.email}
          </p>

          {/* Divider */}
          <div className="h-px bg-white/[0.06] mb-8" />

          {/* Info grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fields.map((item, i) => (
              <div
                key={i}
                className="group flex items-start gap-3 bg-white/[0.03] border border-white/[0.06] rounded-xl p-4
                  hover:bg-white/[0.06] hover:border-emerald-500/20 transition-all duration-200"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <svg
                    className="w-4 h-4 text-emerald-400/80"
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
                <div className="min-w-0">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-white/40 mb-1">
                    {item.label}
                  </p>
                  <p className="text-white/90 text-sm font-medium truncate">
                    {item.value || "—"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
