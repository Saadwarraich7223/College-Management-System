import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import Spinner from "../../../../../utils/Spinner";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { studentUpdatePassword } from "../../../../../redux/actions/studentActions";
import * as classes from "../../../../../utils/styles";

const Body = () => {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  const update = (e) => {
    e.preventDefault();
    setLoading(true);
    dispatch(
      studentUpdatePassword(
        {
          newPassword,
          confirmPassword,
          email: user.result.email,
        },
        navigate,
      ),
    );
  };

  useEffect(() => {
    if (store.errors) {
      setLoading(false);
      setNewPassword("");
      setConfirmPassword("");
    }
  }, [store.errors]);

  const inputClass =
    "flex-1 bg-transparent text-white/80 placeholder:text-white/20 text-sm outline-none py-0.5";

  return (
    <div className="relative z-10 max-w-md space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
          <VisibilityOffIcon
            style={{ fontSize: 16 }}
            className="text-rose-400"
          />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Change Password
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Set a new password for your account
          </p>
        </div>
      </div>

      {/* Card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Rose accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-orange-500 to-transparent" />

        <form onSubmit={update} className="p-8 space-y-8">
          {/* Section label */}
          <div className="flex items-center gap-3">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
              New Credentials
            </p>
            <div className="flex-1 h-px bg-white/[0.06]" />
          </div>

          <div className="space-y-5">
            {/* New Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest uppercase text-white/40">
                New Password <span className="text-rose-500">*</span>
              </label>
              <div
                className="flex items-center gap-3 bg-[#1e2130] border border-white/10 rounded-xl px-4 py-2.5
                focus-within:border-rose-500/50 focus-within:bg-[#222638] focus-within:shadow-lg focus-within:shadow-rose-500/10
                transition-all duration-200"
              >
                <input
                  onChange={(e) => setNewPassword(e.target.value)}
                  value={newPassword}
                  required
                  type={showPassword ? "text" : "password"}
                  className={inputClass}
                  placeholder="Enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-white/30 hover:text-white/60 transition-colors duration-200 flex-shrink-0"
                >
                  {showPassword ? (
                    <VisibilityIcon style={{ fontSize: 18 }} />
                  ) : (
                    <VisibilityOffIcon style={{ fontSize: 18 }} />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest uppercase text-white/40">
                Confirm Password <span className="text-rose-500">*</span>
              </label>
              <div
                className="flex items-center gap-3 bg-[#1e2130] border border-white/10 rounded-xl px-4 py-2.5
                focus-within:border-rose-500/50 focus-within:bg-[#222638] focus-within:shadow-lg focus-within:shadow-rose-500/10
                transition-all duration-200"
              >
                <input
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  value={confirmPassword}
                  required
                  type={showPassword ? "text" : "password"}
                  className={inputClass}
                  placeholder="Re-enter new password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-white/30 hover:text-white/60 transition-colors duration-200 flex-shrink-0"
                >
                  {showPassword ? (
                    <VisibilityIcon style={{ fontSize: 18 }} />
                  ) : (
                    <VisibilityOffIcon style={{ fontSize: 18 }} />
                  )}
                </button>
              </div>
            </div>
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
              After updating your password you will be{" "}
              <span className="text-rose-400 font-semibold">
                logged out automatically
              </span>
              . Use your new password to log back in.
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
              Update Password
            </button>

            <button
              type="button"
              onClick={() => navigate("/student/update")}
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

          {error.mismatchError && (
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
              <p className="text-rose-400 text-sm">{error.mismatchError}</p>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default Body;
