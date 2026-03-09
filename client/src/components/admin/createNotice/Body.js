import React, { useEffect, useState } from "react";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useDispatch, useSelector } from "react-redux";
import { createNotice } from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import { CREATE_NOTICE, SET_ERRORS } from "../../../redux/actionTypes";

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
  const [value, setValue] = useState({
    date: "",
    noticeFor: "",
    topic: "",
    content: "",
    from: "",
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setValue({ date: "", noticeFor: "", topic: "", content: "", from: "" });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(createNotice(value));
  };

  useEffect(() => {
    if (store.errors || store.admin.noticeCreated) {
      setLoading(false);
      if (store.admin.noticeCreated) {
        setValue({ date: "", noticeFor: "", topic: "", content: "", from: "" });
        dispatch({ type: CREATE_NOTICE, payload: false });
        dispatch({ type: SET_ERRORS, payload: {} });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.admin.noticeCreated]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="relative z-10 max-w-4xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <EngineeringIcon
            style={{ fontSize: 16 }}
            className="text-emerald-400"
          />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Create Notice
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Broadcast announcements to faculty, students, or everyone
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-transparent" />

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Notice Details section */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                Notice Details
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <FormField label="Date" required>
                <input
                  required
                  placeholder="YYYY-MM-DD"
                  className={inputClass}
                  type="date"
                  value={value.date}
                  onChange={(e) => setValue({ ...value, date: e.target.value })}
                  style={{ colorScheme: "dark" }}
                />
              </FormField>

              <FormField label="Topic" required>
                <input
                  required
                  placeholder="e.g. Exam Schedule Update"
                  className={inputClass}
                  type="text"
                  value={value.topic}
                  onChange={(e) =>
                    setValue({ ...value, topic: e.target.value })
                  }
                />
              </FormField>

              <FormField label="Send To" required>
                <Select
                  required
                  displayEmpty
                  value={value.noticeFor}
                  onChange={(e) =>
                    setValue({ ...value, noticeFor: e.target.value })
                  }
                  inputProps={{ "aria-label": "Without label" }}
                  sx={selectSx}
                  MenuProps={menuPropsSx}
                >
                  <MenuItem value="">
                    <span
                      style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}
                    >
                      Select audience
                    </span>
                  </MenuItem>
                  <MenuItem value="all">All</MenuItem>
                  <MenuItem value="faculty">Faculty</MenuItem>
                  <MenuItem value="student">Student</MenuItem>
                </Select>
              </FormField>

              <FormField label="From" required>
                <input
                  required
                  placeholder="e.g. Principal / HOD"
                  className={inputClass}
                  type="text"
                  value={value.from}
                  onChange={(e) => setValue({ ...value, from: e.target.value })}
                />
              </FormField>
            </div>
          </div>

          {/* Content section */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                Notice Content
              </p>
              <div className="flex-1 h-px bg-white/[0.06]" />
            </div>

            <FormField label="Content" required>
              <textarea
                rows={8}
                required
                placeholder="Write the notice content here..."
                className={`${inputClass} resize-none leading-relaxed`}
                value={value.content}
                onChange={(e) =>
                  setValue({ ...value, content: e.target.value })
                }
              />
            </FormField>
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
              Publish Notice
            </button>

            <button
              type="button"
              onClick={() => {
                setValue({
                  date: "",
                  noticeFor: "",
                  topic: "",
                  content: "",
                  from: "",
                });
                setError({});
              }}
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
                message="Creating Notice"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#34d399"
              />
            </div>
          )}

          {(error.noticeError || error.backendError) && (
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
                {error.noticeError || error.backendError}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
