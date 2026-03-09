import React, { useEffect, useState, useRef } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import FileBase from "react-file-base64";
import { addStudent } from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Spinner from "../../../utils/Spinner";
import { ADD_STUDENT, SET_ERRORS } from "../../../redux/actionTypes";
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

const SectionDivider = ({ label }) => (
  <div className="flex items-center gap-3 pt-2">
    <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25 whitespace-nowrap">
      {label}
    </p>
    <div className="flex-1 h-px bg-white/[0.06]" />
  </div>
);

const Body = () => {
  const dispatch = useDispatch();
  const store = useSelector((state) => state);
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});
  const errorRef = useRef();

  const emptyValue = {
    name: "",
    dob: "",
    email: "",
    department: "",
    contactNumber: "",
    avatar: "",
    batch: "",
    gender: "",
    year: "",
    fatherName: "",
    motherName: "",
    section: "",
    fatherContactNumber: "",
    motherContactNumber: "",
  };

  const [value, setValue] = useState(emptyValue);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      errorRef.current?.scrollIntoView({ behavior: "smooth" });
      setValue({ ...value, email: "" });
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(addStudent(value));
    setError({});
    setLoading(true);
  };

  const handleClear = () => {
    setValue(emptyValue);
    setError({});
  };

  useEffect(() => {
    if (store.errors || store.admin.studentAdded) {
      setLoading(false);
      if (store.admin.studentAdded) {
        setValue(emptyValue);
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_STUDENT, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.admin.studentAdded]);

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
            Add Student
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Register a new student account
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-transparent" />

        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-8 overflow-y-auto max-h-[75vh] scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
        >
          {/* ── Section 1: Personal Info ── */}
          <SectionDivider label="Personal Information" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Full Name" required>
              <input
                placeholder="e.g. Ahmed Raza"
                required
                className={inputClass}
                type="text"
                value={value.name}
                onChange={(e) => setValue({ ...value, name: e.target.value })}
              />
            </FormField>

            <FormField label="Date of Birth" required>
              <input
                required
                className={inputClass}
                type="date"
                value={value.dob}
                onChange={(e) => setValue({ ...value, dob: e.target.value })}
                style={{ colorScheme: "dark" }}
              />
            </FormField>

            <FormField label="Email Address" required>
              <input
                required
                placeholder="e.g. student@abc.edu"
                className={inputClass}
                type="email"
                value={value.email}
                onChange={(e) => setValue({ ...value, email: e.target.value })}
              />
            </FormField>

            <FormField label="Contact Number" required>
              <input
                required
                placeholder="e.g. 03001234567"
                className={inputClass}
                type="number"
                value={value.contactNumber}
                onChange={(e) =>
                  setValue({ ...value, contactNumber: e.target.value })
                }
              />
            </FormField>

            <FormField label="Gender" required>
              <Select
                required
                displayEmpty
                value={value.gender}
                onChange={(e) => setValue({ ...value, gender: e.target.value })}
                inputProps={{ "aria-label": "Without label" }}
                sx={selectSx}
                MenuProps={menuPropsSx}
              >
                <MenuItem value="">
                  <span
                    style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}
                  >
                    Select gender
                  </span>
                </MenuItem>
                <MenuItem value="Male">Male</MenuItem>
                <MenuItem value="Female">Female</MenuItem>
                <MenuItem value="Other">Other</MenuItem>
              </Select>
            </FormField>

            <FormField label="Avatar / Profile Photo">
              <div className="flex items-center gap-3 bg-[#1e2130] border border-white/10 rounded-xl px-4 py-2.5 hover:border-white/20 transition-all duration-200 cursor-pointer">
                <svg
                  className="w-4 h-4 text-white/30 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                <span className="text-white/25 text-sm">
                  <FileBase
                    type="file"
                    multiple={false}
                    onDone={({ base64 }) =>
                      setValue({ ...value, avatar: base64 })
                    }
                  />
                </span>
              </div>
            </FormField>
          </div>

          {/* ── Section 2: Academic Info ── */}
          <SectionDivider label="Academic Information" />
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

            <FormField label="Batch" required>
              <input
                required
                placeholder="e.g. 2021-2025"
                className={inputClass}
                type="text"
                value={value.batch}
                onChange={(e) => setValue({ ...value, batch: e.target.value })}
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

            <FormField label="Section" required>
              <Select
                required
                displayEmpty
                value={value.section}
                onChange={(e) =>
                  setValue({ ...value, section: e.target.value })
                }
                inputProps={{ "aria-label": "Without label" }}
                sx={selectSx}
                MenuProps={menuPropsSx}
              >
                <MenuItem value="">
                  <span
                    style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}
                  >
                    Select section
                  </span>
                </MenuItem>
                <MenuItem value="1">Section 1</MenuItem>
                <MenuItem value="2">Section 2</MenuItem>
                <MenuItem value="3">Section 3</MenuItem>
              </Select>
            </FormField>
          </div>

          {/* ── Section 3: Guardian Info ── */}
          <SectionDivider label="Guardian Information" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Father's Name" required>
              <input
                required
                placeholder="e.g. Muhammad Ali"
                className={inputClass}
                type="text"
                value={value.fatherName}
                onChange={(e) =>
                  setValue({ ...value, fatherName: e.target.value })
                }
              />
            </FormField>

            <FormField label="Father's Contact" required>
              <input
                required
                placeholder="e.g. 03001234567"
                className={inputClass}
                type="number"
                value={value.fatherContactNumber}
                onChange={(e) =>
                  setValue({ ...value, fatherContactNumber: e.target.value })
                }
              />
            </FormField>

            <FormField label="Mother's Name" required>
              <input
                required
                placeholder="e.g. Fatima Bibi"
                className={inputClass}
                type="text"
                value={value.motherName}
                onChange={(e) =>
                  setValue({ ...value, motherName: e.target.value })
                }
              />
            </FormField>

            <FormField label="Mother's Contact" required>
              <input
                required
                placeholder="e.g. 03001234567"
                className={inputClass}
                type="number"
                value={value.motherContactNumber}
                onChange={(e) =>
                  setValue({ ...value, motherContactNumber: e.target.value })
                }
              />
            </FormField>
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
              A username and password will be auto-generated for the new student
              upon submission.
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.06]" />

          {/* Actions */}
          <div className="flex items-center gap-3" ref={errorRef}>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white tracking-wide
                bg-gradient-to-r from-emerald-500 to-teal-500
                shadow-lg shadow-emerald-500/20
                hover:from-emerald-400 hover:to-teal-400 hover:shadow-emerald-500/30
                hover:scale-[1.02] active:scale-100
                transition-all duration-300"
            >
              Add Student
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
                message="Adding Student"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#34d399"
              />
            </div>
          )}

          {(error.emailError || error.backendError) && (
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
                {error.emailError || error.backendError}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
