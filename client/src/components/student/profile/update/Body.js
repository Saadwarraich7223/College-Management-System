import React, { useEffect, useState } from "react";
import SecurityUpdateIcon from "@mui/icons-material/SecurityUpdate";
import FileBase from "react-file-base64";
import { useDispatch, useSelector } from "react-redux";
import { updateStudent } from "../../../../redux/actions/studentActions";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useNavigate } from "react-router-dom";
import { MenuItem, Select } from "@mui/material";
import Spinner from "../../../../utils/Spinner";
import { SET_ERRORS } from "../../../../redux/actionTypes";
import * as classes from "../../../../utils/styles";

const inputClass =
  "w-full bg-[#1e2130] border border-white/10 text-white/80 placeholder:text-white/30 text-sm rounded-xl px-4 py-2.5 outline-none focus:border-rose-500/50 focus:bg-[#222638] focus:shadow-lg focus:shadow-rose-500/10 transition-all duration-200";

const inputClassDisabled =
  "w-full bg-[#1a1c26] border border-white/[0.06] text-white/25 placeholder:text-white/20 text-sm rounded-xl px-4 py-2.5 outline-none opacity-40 cursor-not-allowed";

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
    borderColor: "rgba(244,63,94,0.5)",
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
        "&:hover": { backgroundColor: "rgba(244,63,94,0.1)" },
        "&.Mui-selected": {
          backgroundColor: "rgba(244,63,94,0.15)",
          color: "#fb7185",
        },
      },
    },
  },
};

const FormField = ({ label, children }) => (
  <div className="space-y-1.5">
    <label className="text-xs font-bold tracking-widest uppercase text-white/40">
      {label}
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
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const store = useSelector((state) => state);
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState({});

  const [value, setValue] = useState({
    name: "",
    dob: "",
    email: user.result.email,
    department: "",
    contactNumber: "",
    avatar: "",
    batch: "",
    year: "",
    motherName: "",
    fatherName: "",
    fatherContactNumber: "",
    section: "",
  });

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    if (
      value.name === "" &&
      value.dob === "" &&
      value.department === "" &&
      value.contactNumber === "" &&
      value.avatar === "" &&
      value.batch === "" &&
      value.year === "" &&
      value.motherName === "" &&
      value.fatherName === "" &&
      value.fatherContactNumber === "" &&
      value.section === ""
    ) {
      alert("Enter at least one value");
      setLoading(false);
    } else {
      dispatch(updateStudent(value));
      alert("Kindly login again to see updates");
    }
  };

  useEffect(() => {
    if (store.errors || store.student.updatedStudent) {
      setLoading(false);
    } else {
      setLoading(true);
    }
  }, [store.errors, store.student.updatedStudent]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="relative z-10 max-w-4xl space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
            <SecurityUpdateIcon
              style={{ fontSize: 16 }}
              className="text-rose-400"
            />
          </div>
          <div>
            <h1 className="text-white font-semibold text-lg leading-none">
              Update Profile
            </h1>
            <p className="text-white/30 text-xs mt-0.5">
              Only fill in the fields you want to change
            </p>
          </div>
        </div>

        {/* Change password */}
        <button
          onClick={() => navigate("/student/update/password")}
          className="flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-sm
            text-white/60 border border-white/10 bg-white/[0.04]
            hover:text-white hover:bg-white/[0.08] hover:border-rose-500/30
            transition-all duration-200"
        >
          <VisibilityOffIcon style={{ fontSize: 16 }} />
          Change Password
        </button>
      </div>

      {/* Form card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Rose accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-orange-500 to-transparent" />

        <form
          onSubmit={handleSubmit}
          className="p-8 space-y-8 overflow-y-auto max-h-[70vh] scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
        >
          {/* Personal Info */}
          <SectionDivider label="Personal Information" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Full Name">
              <input
                placeholder={user.result?.name}
                className={inputClass}
                type="text"
                value={value.name}
                onChange={(e) => setValue({ ...value, name: e.target.value })}
              />
            </FormField>

            <FormField label="Date of Birth">
              <input
                placeholder={user.result?.dob}
                className={inputClass}
                type="text"
                value={value.dob}
                onChange={(e) => setValue({ ...value, dob: e.target.value })}
              />
            </FormField>

            <FormField label="Email Address">
              <input
                placeholder={user.result?.email}
                disabled
                className={inputClassDisabled}
                type="text"
              />
            </FormField>

            <FormField label="Contact Number">
              <input
                placeholder={user.result?.contactNumber}
                className={inputClass}
                type="text"
                value={value.contactNumber}
                onChange={(e) =>
                  setValue({ ...value, contactNumber: e.target.value })
                }
              />
            </FormField>

            <FormField label="Avatar / Profile Photo">
              <div
                className="flex items-center gap-3 bg-[#1e2130] border border-white/10 rounded-xl px-4 py-2.5
                hover:border-white/20 transition-all duration-200 cursor-pointer"
              >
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

          {/* Academic Info */}
          <SectionDivider label="Academic Information" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Department">
              <Select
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
                    {user.result?.department || "Select department"}
                  </span>
                </MenuItem>
                {departments?.map((dp, idx) => (
                  <MenuItem key={idx} value={dp.department}>
                    {dp.department}
                  </MenuItem>
                ))}
              </Select>
            </FormField>

            <FormField label="Batch">
              <input
                placeholder={user.result?.batch}
                className={inputClass}
                value={value.batch}
                onChange={(e) => setValue({ ...value, batch: e.target.value })}
                type="text"
              />
            </FormField>

            <FormField label="Year">
              <input
                placeholder={user.result?.year}
                className={inputClass}
                type="text"
                value={value.year}
                onChange={(e) => setValue({ ...value, year: e.target.value })}
              />
            </FormField>

            <FormField label="Section">
              <input
                placeholder={user.result?.section}
                className={inputClass}
                type="text"
                value={value.section}
                onChange={(e) =>
                  setValue({ ...value, section: e.target.value })
                }
              />
            </FormField>
          </div>

          {/* Guardian Info */}
          <SectionDivider label="Guardian Information" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <FormField label="Father's Name">
              <input
                placeholder={user.result?.fatherName}
                className={inputClass}
                value={value.fatherName}
                onChange={(e) =>
                  setValue({ ...value, fatherName: e.target.value })
                }
                type="text"
              />
            </FormField>

            <FormField label="Father's Contact Number">
              <input
                placeholder={user.result?.fatherContactNumber}
                className={inputClass}
                value={value.fatherContactNumber}
                onChange={(e) =>
                  setValue({ ...value, fatherContactNumber: e.target.value })
                }
                type="text"
              />
            </FormField>

            <FormField label="Mother's Name">
              <input
                placeholder={user.result?.motherName}
                className={inputClass}
                value={value.motherName}
                onChange={(e) =>
                  setValue({ ...value, motherName: e.target.value })
                }
                type="text"
              />
            </FormField>
          </div>

          {/* Info banner */}
          <div className="flex items-start gap-3 bg-rose-500/[0.07] border border-rose-500/20 rounded-xl px-4 py-3">
            <svg
              className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5"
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
            <p className="text-rose-300/70 text-xs leading-relaxed">
              Leave any field blank to keep its current value. You will need to{" "}
              <span className="text-rose-400 font-semibold">log in again</span>{" "}
              after saving to see your updated profile.
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.06]" />

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl font-semibold text-sm text-white tracking-wide
                bg-gradient-to-r from-rose-500 to-orange-500
                shadow-lg shadow-rose-500/20
                hover:from-rose-400 hover:to-orange-400 hover:shadow-rose-500/30
                hover:scale-[1.02] active:scale-100
                transition-all duration-300"
            >
              Save Changes
            </button>

            <button
              type="button"
              onClick={() => navigate("/student/profile")}
              className="px-6 py-2.5 rounded-xl font-semibold text-sm
                text-white/50 border border-white/10 bg-white/[0.04]
                hover:text-white/80 hover:bg-white/[0.08] hover:border-white/20
                transition-all duration-200"
            >
              Cancel
            </button>
          </div>

          {/* Feedback */}
          {loading && (
            <div className="flex justify-start">
              <Spinner
                message="Updating"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#fb7185"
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
