import React, { useState } from "react";
import HomeIcon from "@mui/icons-material/Home";
import Calendar from "react-calendar";
import EngineeringIcon from "@mui/icons-material/Engineering";
import BoyIcon from "@mui/icons-material/Boy";
import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import "react-calendar/dist/Calendar.css";
import { useSelector } from "react-redux";
import Notice from "../notices/Notice";
import ShowNotice from "../notices/ShowNotice";
import ReplyIcon from "@mui/icons-material/Reply";

const StatCard = ({ icon, label, value, gradient, glow }) => (
  <div
    className={`relative flex items-center gap-4 bg-gray-800 border border-white/[0.08] rounded-2xl p-5
      hover:border-white/[0.15] hover:-translate-y-0.5 hover:shadow-xl
      transition-all duration-300 overflow-hidden group`}
  >
    {/* Glow blob */}
    <div
      className={`absolute -top-4 -right-4 w-20 h-20 ${glow} rounded-full blur-2xl opacity-50 group-hover:opacity-80 transition-opacity duration-300`}
    />

    {/* Icon */}
    <div
      className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md flex-shrink-0`}
    >
      {icon}
    </div>

    {/* Text */}
    <div className="relative">
      <p className="text-white/50 text-xs font-semibold tracking-widest uppercase">
        {label}
      </p>
      <p className="text-white text-2xl font-bold mt-0.5">{value ?? "—"}</p>
    </div>
  </div>
);

const Body = () => {
  const [open, setOpen] = useState(false);
  const [openNotice, setOpenNotice] = useState({});
  const notices = useSelector((state) => state.admin.notices.result);
  const [value, onChange] = useState(new Date());
  const students = useSelector((state) => state.admin.allStudent);
  const faculties = useSelector((state) => state.admin.allFaculty);
  const admins = useSelector((state) => state.admin.allAdmin);
  const departments = useSelector((state) => state.admin.allDepartment);

  return (
    <div className="relative z-10 max-w-6xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-600/20 flex items-center justify-center">
          <HomeIcon style={{ fontSize: 16 }} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Dashboard
          </h1>
          <p className="text-white/40 text-xs mt-0.5">
            Institute overview at a glance
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={
            <EngineeringIcon style={{ fontSize: 22 }} className="text-white" />
          }
          label="Faculty"
          value={faculties?.length}
          gradient="from-indigo-500 to-violet-600"
          glow="bg-indigo-500"
        />
        <StatCard
          icon={<BoyIcon style={{ fontSize: 22 }} className="text-white" />}
          label="Students"
          value={students?.length}
          gradient="from-rose-500 to-orange-500"
          glow="bg-rose-500"
        />
        <StatCard
          icon={
            <SupervisorAccountIcon
              style={{ fontSize: 22 }}
              className="text-white"
            />
          }
          label="Admins"
          value={admins?.length}
          gradient="from-emerald-500 to-teal-600"
          glow="bg-emerald-500"
        />
        <StatCard
          icon={
            <MenuBookIcon style={{ fontSize: 22 }} className="text-white" />
          }
          label="Departments"
          value={departments?.length}
          gradient="from-amber-500 to-orange-500"
          glow="bg-amber-500"
        />
      </div>

      {/* Bottom row: Calendar + Notices */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Calendar */}
        <div className="bg-gray-800 border border-white/[0.08] rounded-2xl p-3 shadow-md w-full lg:w-64 overflow-hidden">
          <p className="text-[9px] font-bold tracking-[0.2em] uppercase text-white/40 mb-2">
            Calendar
          </p>
          <style>{`
            .react-calendar {
              background: transparent !important;
              border: none !important;
              font-family: inherit !important;
              color: rgba(255,255,255,0.7) !important;
              width: 100% !important;
            }
            .react-calendar__navigation button {
              color: rgba(255,255,255,0.7) !important;
              background: transparent !important;
              font-size: 12px !important;
              font-weight: 600 !important;
              border-radius: 6px !important;
              min-width: 28px !important;
            }
            .react-calendar__month-view__weekdays {
              color: rgba(255,255,255,0.3) !important;
              font-size: 9px !important;
              font-weight: 700 !important;
              text-transform: uppercase !important;
              letter-spacing: 0.1em !important;
            }
            .react-calendar__tile {
              color: rgba(255,255,255,0.6) !important;
              background: transparent !important;
              border-radius: 6px !important;
              font-size: 11px !important;
              padding: 4px 2px !important;
            }
            .react-calendar__tile:hover {
              background: rgba(255,255,255,0.06) !important;
            }
            .react-calendar__tile--now {
              background: rgba(16,185,129,0.15) !important;
              color: #34d399 !important;
              font-weight: 700 !important;
            }
            .react-calendar__tile--active {
              background: linear-gradient(135deg, #10b981, #14b8a6) !important;
              color: white !important;
              font-weight: 700 !important;
              box-shadow: 0 3px 8px rgba(16,185,129,0.3) !important;
            }
            .react-calendar__tile--active:hover {
              background: linear-gradient(135deg, #059669, #0d9488) !important;
            }
            .react-calendar__month-view__days__day--neighboringMonth {
              color: rgba(255,255,255,0.2) !important;
            }
          `}</style>
          <Calendar onChange={onChange} value={value} />
        </div>

        {/* Notices */}
        <div className="flex-1 bg-gray-800 border border-white/[0.08] rounded-2xl shadow-md flex flex-col overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-white/[0.06]">
            {open && (
              <button
                onClick={() => setOpen(false)}
                className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center
                  hover:bg-white/[0.09] transition-all duration-200 flex-shrink-0"
              >
                <ReplyIcon style={{ fontSize: 15 }} className="text-white/50" />
              </button>
            )}
            <div className="flex items-center gap-2 flex-1">
              <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400/50" />
              <h2 className="text-white font-semibold text-sm">
                {open ? "Notice Detail" : "Recent Notices"}
              </h2>
            </div>
            {!open && (
              <span className="text-[10px] font-bold tracking-widest uppercase text-white/20">
                {notices?.length ?? 0} total
              </span>
            )}
          </div>

          <div className="flex-1 overflow-y-auto min-h-0 max-h-64 hide-scrollbar px-4 py-3 space-y-2 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
            {!open ? (
              notices?.length > 0 ? (
                notices.map((notice, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setOpen(true);
                      setOpenNotice(notice);
                    }}
                    className="group flex items-start gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]
                      hover:bg-white/[0.06] hover:border-emerald-500/20 cursor-pointer
                      transition-all duration-200"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400/60 mt-1.5 flex-shrink-0 group-hover:bg-emerald-400 transition-colors duration-200" />
                    <Notice idx={idx} notice={notice} notFor="" />
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-32 gap-2">
                  <p className="text-white/30 text-sm">No notices yet</p>
                </div>
              )
            ) : (
              <ShowNotice notice={openNotice} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
