import React, { useEffect, useState } from "react";
import AddIcon from "@mui/icons-material/Add";
import { useDispatch, useSelector } from "react-redux";
import { addDepartment } from "../../../redux/actions/adminActions";
import Spinner from "../../../utils/Spinner";
import { ADD_DEPARTMENT, SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const Body = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [department, setDepartment] = useState("");
  const store = useSelector((state) => state);
  const [error, setError] = useState({});

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
    }
  }, [store.errors]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError({});
    setLoading(true);
    dispatch(addDepartment({ department }));
    setDepartment("");
  };

  useEffect(() => {
    if (store.errors || store.admin.departmentAdded) {
      setLoading(false);
      if (store.admin.departmentAdded) {
        setDepartment("");
        dispatch({ type: SET_ERRORS, payload: {} });
        dispatch({ type: ADD_DEPARTMENT, payload: false });
      }
    } else {
      setLoading(true);
    }
  }, [store.errors, store.admin.departmentAdded]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  return (
    <div className="relative z-10 max-w-2xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
          <AddIcon style={{ fontSize: 16 }} className="text-emerald-400" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Add Department
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Create a new academic department
          </p>
        </div>
      </div>

      {/* Form card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-emerald-500 via-teal-500 to-transparent" />

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Section label */}
          <div className="flex items-center gap-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
              Department Details
            </p>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          {/* Input field */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-white/40">
              Department Name
              <span className="text-emerald-500 text-xs">*</span>
            </label>
            <input
              placeholder="e.g. Computer Science"
              required
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              className="w-full bg-[#1e2130] border border-white/10 text-white/80 placeholder:text-white/20 text-sm rounded-xl px-4 py-2.5 outline-none
                focus:border-emerald-500/50 focus:bg-[#222638] focus:shadow-lg focus:shadow-emerald-500/10
                transition-all duration-200"
            />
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
              Once created, the department will be available when assigning
              faculty, students, and admins. Use a clear, official name.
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
              Add Department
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
                message="Adding Department"
                height={30}
                width={150}
                color="#ffffff"
                messageColor="#34d399"
              />
            </div>
          )}

          {(error.departmentError || error.backendError) && (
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
                {error.departmentError || error.backendError}
              </p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
