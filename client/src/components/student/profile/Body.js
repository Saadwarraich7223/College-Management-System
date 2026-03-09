import React from "react";
import AssignmentIndIcon from "@mui/icons-material/AssignmentInd";
import SecurityUpdateIcon from "@mui/icons-material/SecurityUpdate";
import { Avatar } from "@mui/material";
import Data from "./Data";
import { useNavigate } from "react-router-dom";

const InfoField = ({ label, value }) => (
  <div className="space-y-1">
    <p className="text-[10px] font-bold tracking-widest uppercase text-white/25">
      {label}
    </p>
    <p className="text-white/80 text-sm font-medium">{value || "—"}</p>
  </div>
);

const Body = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  return (
    <div className="relative z-10 max-w-4xl space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
            <AssignmentIndIcon
              style={{ fontSize: 16 }}
              className="text-rose-400"
            />
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg leading-none">
              Profile
            </h1>
            <p className="text-white/30 text-xs mt-0.5">
              Your personal and academic information
            </p>
          </div>
        </div>

        {/* Update button */}
        <button
          onClick={() => navigate("/student/update")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm
            text-white/60 border border-white/10 bg-white/[0.04]
            hover:text-white hover:bg-white/[0.08] hover:border-rose-500/30
            transition-all duration-200"
        >
          <SecurityUpdateIcon style={{ fontSize: 16 }} />
          Update
        </button>
      </div>

      {/* Profile card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Rose accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-orange-500 to-transparent" />

        {/* Gradient banner */}
        <div className="relative h-24 bg-gradient-to-r from-rose-500/20 via-orange-500/10 to-transparent">
          {/* Overlapping avatar */}
          <div className="absolute left-8 -bottom-8">
            <div className="relative">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-rose-500/20 to-orange-500/10 border-2 border-rose-500/30 p-0.5 shadow-xl shadow-rose-500/20">
                <Avatar
                  src={user.result.avatar}
                  sx={{ width: "100%", height: "100%", borderRadius: "14px" }}
                />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#161820]" />
            </div>
          </div>

          {/* Name + dept in banner */}
          <div className="absolute left-28 bottom-3">
            <p className="text-white font-bold text-base leading-none">
              {user.result.name}
            </p>
            <p className="text-white/40 text-xs mt-0.5">
              {user.result.department} · Year {user.result.year}
            </p>
          </div>
        </div>

        <div className="pt-12 px-8 pb-8 space-y-8">
          {/* Personal Information */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25 whitespace-nowrap">
                Personal Information
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
              <InfoField label="Full Name" value={user.result.name} />
              <InfoField label="Email" value={user.result.email} />
              <InfoField label="Username" value={user.result.username} />
              <InfoField label="Date of Birth" value={user.result.dob} />
              <InfoField
                label="Contact Number"
                value={user.result.contactNumber}
              />
              <InfoField label="Gender" value={user.result.gender} />
            </div>
          </div>

          {/* Academic Information */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25 whitespace-nowrap">
                Academic Information
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
              <InfoField label="Department" value={user.result.department} />
              <InfoField label="Year" value={user.result.year} />
              <InfoField label="Section" value={user.result.section} />
              <InfoField label="Batch" value={user.result.batch} />
            </div>
          </div>

          {/* Guardian Information */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25 whitespace-nowrap">
                Guardian Information
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
              <InfoField label="Father's Name" value={user.result.fatherName} />
              <InfoField
                label="Father's Contact"
                value={user.result.fatherContactNumber}
              />
              <InfoField label="Mother's Name" value={user.result.motherName} />
              <InfoField
                label="Mother's Contact"
                value={user.result.motherContactNumber}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
