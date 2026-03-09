import React, { useEffect, useState } from "react";
import BoyIcon from "@mui/icons-material/Boy";
import { useDispatch, useSelector } from "react-redux";
import { getStudent } from "../../../redux/actions/adminActions";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { SET_ERRORS } from "../../../redux/actionTypes";

const selectSx = {
  width: "100%",
  height: 42,
  borderRadius: "12px",
  backgroundColor: "#1e2130",
  color: "rgba(255,255,255,0.7)",
  fontSize: "14px",
  ".MuiOutlinedInput-notchedOutline": { borderColor: "rgba(255,255,255,0.1)" },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(255,255,255,0.2)",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "rgba(16,185,129,0.5)",
  },
  ".MuiSvgIcon-root": { color: "rgba(255,255,255,0.3)" },
};

const menuPropsSx = {
  PaperProps: {
    sx: {
      backgroundColor: "#1e2130",
      border: "1px solid rgba(255,255,255,0.1)",
      borderRadius: "12px",
      color: "rgba(255,255,255,0.7)",
      marginTop: "4px",
      boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
      "& .MuiMenuItem-root": {
        fontSize: "14px",
        "&:hover": { backgroundColor: "rgba(16,185,129,0.1)" },
        "&.Mui-selected": {
          backgroundColor: "rgba(16,185,129,0.15)",
          color: "#34d399",
        },
      },
    },
  },
};

const Body = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const [value, setValue] = useState({ department: "", year: "" });
  const [search, setSearch] = useState(false);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(true);
    setLoading(true);
    setError({});
    dispatch(getStudent(value));
  };

  const students = useSelector((state) => state.admin.students.result);

  useEffect(() => {
    if (students?.length !== 0) setLoading(false);
  }, [students]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="relative z-10 max-w-5xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <BoyIcon style={{ fontSize: 16 }} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            All Students
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Browse enrolled students by department and year
          </p>
        </div>
      </div>

      {/* Main card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Emerald accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-transparent" />

        <div className="p-8 flex flex-col lg:flex-row gap-8">
          {/* Filter panel */}
          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 lg:w-56 flex-shrink-0"
          >
            <div className="flex items-center gap-3 mb-1">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                Filter
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            {/* Department */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest uppercase text-white/40">
                Department
              </label>
              <Select
                required
                displayEmpty
                value={value.department}
                onChange={(e) =>
                  setValue({ ...value, department: e.target.value })
                }
                inputProps={{ "aria-label": "Without label" }}
                sx={selectSx}
                MenuProps={menuPropsSx}
              >
                <MenuItem value="">
                  <span
                    style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}
                  >
                    Select dept.
                  </span>
                </MenuItem>
                {departments?.map((dp, idx) => (
                  <MenuItem key={idx} value={dp.department}>
                    {dp.department}
                  </MenuItem>
                ))}
              </Select>
            </div>

            {/* Year */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest uppercase text-white/40">
                Year
              </label>
              <Select
                required
                displayEmpty
                value={value.year}
                onChange={(e) => setValue({ ...value, year: e.target.value })}
                inputProps={{ "aria-label": "Without label" }}
                sx={selectSx}
                MenuProps={menuPropsSx}
              >
                <MenuItem value="">
                  <span
                    style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}
                  >
                    Select year
                  </span>
                </MenuItem>
                <MenuItem value="1">Year 1</MenuItem>
                <MenuItem value="2">Year 2</MenuItem>
                <MenuItem value="3">Year 3</MenuItem>
                <MenuItem value="4">Year 4</MenuItem>
              </Select>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl font-semibold text-sm text-white tracking-wide
                bg-gradient-to-r from-emerald-500 to-teal-500
                shadow-lg shadow-emerald-500/20
                hover:from-emerald-400 hover:to-teal-400 hover:shadow-emerald-500/30
                hover:scale-[1.02] active:scale-100
                transition-all duration-300"
            >
              Search
            </button>

            {/* Info box */}
            <div className="flex items-start gap-2 bg-emerald-500/[0.07] border border-emerald-500/20 rounded-xl px-3 py-3 mt-1">
              <svg
                className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <p className="text-emerald-300/60 text-[11px] leading-relaxed">
                Select both a department and year to view enrolled students.
              </p>
            </div>
          </form>

          {/* Vertical divider */}
          <div className="hidden lg:block w-px bg-white/[0.06] self-stretch" />

          {/* Results panel */}
          <div className="flex-1 space-y-4">
            {/* Loading */}
            {loading && (
              <div className="flex items-center justify-center h-40">
                <Spinner
                  message="Loading"
                  height={50}
                  width={150}
                  color="#ffffff"
                  messageColor="#34d399"
                />
              </div>
            )}

            {/* Error */}
            {(error.noStudentError || error.backendError) && (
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
                  {error.noStudentError || error.backendError}
                </p>
              </div>
            )}

            {/* Empty search prompt */}
            {!search && !loading && (
              <div className="flex flex-col items-center justify-center h-48 gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center">
                  <BoyIcon style={{ fontSize: 26 }} className="text-white/20" />
                </div>
                <p className="text-white/20 text-sm">
                  Select a department and year to view students
                </p>
              </div>
            )}

            {/* Results table */}
            {search &&
              !loading &&
              Object.keys(error).length === 0 &&
              students?.length !== 0 && (
                <div className="space-y-3">
                  {/* Section label + count */}
                  <div className="flex items-center justify-between">
                    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                      Results
                    </p>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-white/20">
                      {students?.length} students
                    </span>
                  </div>

                  {/* Table header */}
                  <div className="grid grid-cols-10 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                    <p className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/25">
                      Sr.
                    </p>
                    <p className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/25">
                      Name
                    </p>
                    <p className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/25">
                      Username
                    </p>
                    <p className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/25">
                      Email
                    </p>
                    <p className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/25">
                      Sec.
                    </p>
                    <p className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/25">
                      Batch
                    </p>
                  </div>

                  {/* Table rows */}
                  <div className="space-y-1.5 max-h-72 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 pr-1">
                    {students?.map((stu, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-10 items-center px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05]
                        hover:bg-white/[0.06] hover:border-emerald-500/15 transition-all duration-200 group"
                      >
                        <p className="col-span-1 text-white/40 text-sm">
                          {idx + 1}
                        </p>
                        <p className="col-span-2 text-white/80 text-sm font-medium truncate pr-2">
                          {stu.name}
                        </p>
                        <p className="col-span-2 text-white/50 text-sm truncate pr-2">
                          {stu.username}
                        </p>
                        <p className="col-span-2 text-white/50 text-sm truncate pr-2">
                          {stu.email}
                        </p>

                        {/* Section badge */}
                        <div className="col-span-1">
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-300/80 text-xs font-bold">
                            {stu.section}
                          </span>
                        </div>

                        {/* Batch badge */}
                        <div className="col-span-2">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/10 text-white/40 text-xs font-mono truncate">
                            {stu.batch}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Body;
