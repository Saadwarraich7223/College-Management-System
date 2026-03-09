import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import { addSubject } from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import { ADD_SUBJECT, SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const inputClass =
  "w-full bg-[#1e2130] border border-white/10 text-white/80 placeholder:text-white/20 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-emerald-500/50 focus:bg-[#222638] focus:shadow-lg focus:shadow-emerald-500/10 transition-all duration-200";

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

const FormField = ({ label, required, children }) => (
  <div className="space-y-1.5">
    <label className="flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-white/40">
      {label}
      {required && <span className="text-emerald-500 text-xs">*</span>}
    </label>
    {children}
  </div>
);

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const emptyValue = {
    subjectName: "",
    subjectCode: "",
    year: "",
    totalLectures: "",
    department: "",
  };

  const [value, setValue] = useState(emptyValue);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue(emptyValue);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(addSubject(value));
  };

  const handleClear = () => {
    setValue(emptyValue);
    setError({});
  };

  useEffect(() => {
    if (store.errors || store.admin.subjectAdded) {
      setLoading(false);
      if (store.admin.subjectAdded) {
        setValue(emptyValue);
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_SUBJECT, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.admin.subjectAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="relative z-10 max-w-4xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <AddIcon style={{ fontSize: 16 }} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Add Subject
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Register a new subject to a department and year
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-transparent" />

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Subject Details section */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                Subject Details
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="Subject Name" required>
                <input
                  placeholder="e.g. Data Structures & Algorithms"
                  required
                  className={inputClass}
                  type="text"
                  value={value.subjectName}
                  onChange={(e) =>
                    setValue({ ...value, subjectName: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Subject Code" required>
                <input
                  required
                  placeholder="e.g. CS-301"
                  className={`${inputClass} font-mono`}
                  type="text"
                  value={value.subjectCode}
                  onChange={(e) =>
                    setValue({ ...value, subjectCode: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Total Lectures" required>
                <input
                  required
                  placeholder="e.g. 45"
                  className={inputClass}
                  type="number"
                  value={value.totalLectures}
                  onChange={(e) =>
                    setValue({ ...value, totalLectures: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Year" required>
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
              </FormField>
            </div>
          </div>

          {/* Assignment section */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                Department Assignment
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="Department" required>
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
                      Select department
                    </span>
                  </MenuItem>
                  {departments?.map((dp, idx) => (
                    <MenuItem key={idx} value={dp.department}>
                      {dp.department}
                    </MenuItem>
                  ))}
                </Select>
              </FormField>

              {/* Preview card — shows summary of entered data */}
              {(value.subjectName || value.subjectCode) && (
                <div className="flex flex-col justify-center gap-2 bg-emerald-500/[0.05] border border-emerald-500/15 rounded-xl px-4 py-3">
                  <p className="text-[10px] font-bold tracking-widest uppercase text-emerald-400/50">
                    Preview
                  </p>
                  {value.subjectName && (
                    <p className="text-white/70 text-sm font-medium leading-none">
                      {value.subjectName}
                    </p>
                  )}
                  <div className="flex items-center gap-2 flex-wrap">
                    {value.subjectCode && (
                      <span className="text-xs font-mono bg-white/[0.06] border border-white/10 text-white/50 px-2 py-0.5 rounded-md">
                        {value.subjectCode}
                      </span>
                    )}
                    {value.year && (
                      <span className="text-xs bg-emerald-500/10 border border-emerald-500/20 text-emerald-400/70 px-2 py-0.5 rounded-md">
                        Year {value.year}
                      </span>
                    )}
                    {value.totalLectures && (
                      <span className="text-xs bg-white/[0.04] border border-white/10 text-white/40 px-2 py-0.5 rounded-md">
                        {value.totalLectures} lec
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Info banner */}
          <div className="flex items-start gap-3 bg-emerald-500/[0.07] border border-emerald-500/20 rounded-xl px-4 py-3">
            <svg
              className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5"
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
            <p className="text-emerald-300/70 text-xs leading-relaxed">
              Once created, this subject will appear in faculty attendance tools
              and student academic records for the assigned department and year.
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.06]" />

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white tracking-wide
                bg-gradient-to-r from-emerald-500 to-teal-500
                shadow-lg shadow-emerald-500/20
                hover:from-emerald-400 hover:to-teal-400 hover:shadow-emerald-500/30
                hover:scale-[1.02] active:scale-100
                transition-all duration-300"
            >
              Add Subject
            </button>

            <button
              type="button"
              onClick={handleClear}
              className="px-6 py-2.5 rounded-xl font-semibold text-sm
                text-white/50 border border-white/10 bg-white/[0.04]
                hover:text-white/80 hover:bg-white/[0.08] hover:border-white/20
                transition-all duration-200"
            >
              Clear
            </button>
          </div>

          {/* Feedback */}
          {loading && (
            <div className="flex justify-start">
              <Spinner
                message="Adding Subject"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#34d399"
              />
            </div>
          )}

          {(error.subjectError || error.backendError) && (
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
                {error.subjectError || error.backendError}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
