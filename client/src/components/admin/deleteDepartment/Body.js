import React, { useEffect, useState } from "react";
import EngineeringIcon from "@mui/icons-material/Engineering";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteDepartment,
  getAllDepartment,
} from "../../../redux/actions/adminActions";
import Select from "@mui/material/Select";
import Spinner from "../../../utils/Spinner";
import * as classes from "../../../utils/styles";
import MenuItem from "@mui/material/MenuItem";
import { DELETE_DEPARTMENT, SET_ERRORS } from "../../../redux/actionTypes";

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

const Body = () => {
  const dispatch = useDispatch();
  const [department, setDepartment] = useState("");
  const [error, setError] = useState({});
  const departments = useSelector((state) => state.admin.allDepartment);
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setError({});
    dispatch(deleteDepartment({ department }));
  };

  const faculties = useSelector((state) => state.admin.faculties.result);

  useEffect(() => {
    if (store.admin.departmentDeleted) {
      setLoading(false);
      setDepartment("");
      dispatch(getAllDepartment());
      dispatch({ type: DELETE_DEPARTMENT, payload: false });
    }
  }, [store.admin.departmentDeleted]);

  useEffect(() => {
    if (faculties?.length !== 0) {
      setLoading(false);
    }
  }, [faculties]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="relative z-10 max-w-2xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
          <EngineeringIcon style={{ fontSize: 16 }} className="text-rose-400" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Delete Department
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Permanently remove a department from the system
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Rose accent strip — destructive action */}
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-rose-400 to-transparent" />

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Section label */}
          <div className="flex items-center gap-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
              Select Department
            </p>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Dropdown */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-white/40">
              Department
              <span className="text-rose-500 text-xs">*</span>
            </label>
            <Select
              required
              displayEmpty
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              inputProps={{ "aria-label": "Without label" }}
              sx={selectSx}
              MenuProps={menuPropsSx}
            >
              <MenuItem value="">
                <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 14 }}>
                  Choose a department
                </span>
              </MenuItem>
              {departments?.map((dp, idx) => (
                <MenuItem key={idx} value={dp.department}>
                  {dp.department}
                </MenuItem>
              ))}
            </Select>
          </div>

          {/* Warning banner */}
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
                d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
              />
            </svg>
            <p className="text-rose-300/70 text-xs leading-relaxed">
              Deleting a department is{" "}
              <span className="text-rose-400 font-semibold">
                permanent and irreversible
              </span>
              . Ensure no faculty, students, or admins are currently assigned to
              this department before proceeding.
            </p>
          </div>

          {/* Divider */}
          <div className="h-px bg-white/[0.06]" />

          {/* Actions */}
          <div className="flex items-center gap-3">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-semibold text-sm text-white tracking-wide
                bg-gradient-to-r from-rose-500 to-rose-600
                shadow-lg shadow-rose-500/20
                hover:from-rose-400 hover:to-rose-500 hover:shadow-rose-500/30
                hover:scale-[1.02] active:scale-100
                transition-all duration-300"
            >
              <EngineeringIcon style={{ fontSize: 15 }} />
              Delete Department
            </button>

            <button
              type="button"
              onClick={() => setDepartment("")}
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
                message="Deleting"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#fb7185"
              />
            </div>
          )}

          {(error.noFacultyError || error.backendError) && (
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
                {error.noFacultyError || error.backendError}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
