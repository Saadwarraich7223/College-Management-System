import React, { useEffect, useState } from "react";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { useDispatch, useSelector } from "react-redux";
import Spinner from "../../../utils/Spinner";
import { SET_ERRORS } from "../../../redux/actionTypes";
import * as classes from "../../../utils/styles";

const Body = () => {
  const dispatch = useDispatch();
  const [error, setError] = useState({});
  const [loading, setLoading] = useState(false);
  const store = useSelector((state) => state);
  const testResult = useSelector((state) => state.student.testResult.result);
  const subjects = useSelector((state) => state.admin.subjects.result);

  useEffect(() => {
    if (Object.keys(store.errors).length !== 0) {
      setError(store.errors);
      setLoading(false);
    }
  }, [store.errors]);

  useEffect(() => {
    if (subjects?.length !== 0) setLoading(false);
  }, [subjects]);

  useEffect(() => {
    dispatch({ type: SET_ERRORS, payload: {} });
  }, []);

  // Derive score color based on percentage
  const getScoreStyle = (marks, totalMarks) => {
    if (!marks || !totalMarks)
      return { color: "text-white/40", bg: "bg-white/[0.05] border-white/10" };
    const pct = (marks / totalMarks) * 100;
    if (pct >= 75)
      return {
        color: "text-emerald-400",
        bg: "bg-emerald-500/10 border-emerald-500/20",
      };
    if (pct >= 50)
      return {
        color: "text-amber-400",
        bg: "bg-amber-500/10 border-amber-500/20",
      };
    return { color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20" };
  };

  return (
    <div className="relative z-10 max-w-4xl space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
          <MenuBookIcon style={{ fontSize: 16 }} className="text-rose-400" />
        </div>
        <div>
          <h1 className="text-white font-semibold text-lg leading-none">
            Test Results
          </h1>
          <p className="text-white/30 text-xs mt-0.5">
            Your academic performance across all tests
          </p>
        </div>
      </div>

      {/* Main card */}
      <div className="bg-[#161820] border border-white/[0.08] rounded-2xl shadow-2xl shadow-black/40 overflow-hidden">
        {/* Rose accent strip */}
        <div className="h-1 w-full bg-gradient-to-r from-rose-500 via-orange-500 to-transparent" />

        <div className="p-8 space-y-4">
          {/* Section label + count */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-white/25">
                Results
              </p>
              <div className="h-px bg-white/[0.06] w-12" />
            </div>
            {testResult?.length > 0 && (
              <span className="text-[10px] font-bold tracking-widest uppercase text-white/20">
                {testResult.length} tests
              </span>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex items-center justify-center h-40">
              <Spinner
                message="Loading"
                height={50}
                width={150}
                color="#ffffff"
                messageColor="#fb7185"
              />
            </div>
          )}

          {/* Error */}
          {error.noSubjectError && (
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
              <p className="text-rose-400 text-sm">{error.noSubjectError}</p>
            </div>
          )}

          {/* Empty state */}
          {!loading &&
            Object.keys(error).length === 0 &&
            (!testResult || testResult.length === 0) && (
              <div className="flex flex-col items-center justify-center h-48 gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-center">
                  <MenuBookIcon
                    style={{ fontSize: 24 }}
                    className="text-white/20"
                  />
                </div>
                <p className="text-white/20 text-sm">
                  No test results available yet
                </p>
              </div>
            )}

          {/* Results table */}
          {!loading &&
            Object.keys(error).length === 0 &&
            testResult?.length > 0 && (
              <div className="space-y-3">
                {/* Score legend */}
                <div className="flex items-center gap-4 pb-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="text-white/30 text-[11px]">≥75%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-400" />
                    <span className="text-white/30 text-[11px]">50–74%</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    <span className="text-white/30 text-[11px]">&lt;50%</span>
                  </div>
                </div>

                {/* Table header */}
                <div className="grid grid-cols-8 px-4 py-2 rounded-lg bg-white/[0.03] border border-white/[0.05]">
                  <p className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/25">
                    Sr.
                  </p>
                  <p className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/25">
                    Code
                  </p>
                  <p className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/25">
                    Subject
                  </p>
                  <p className="col-span-2 text-[10px] font-bold tracking-widest uppercase text-white/25">
                    Test
                  </p>
                  <p className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/25">
                    Marks
                  </p>
                  <p className="col-span-1 text-[10px] font-bold tracking-widest uppercase text-white/25">
                    Total
                  </p>
                </div>

                {/* Table rows */}
                <div className="space-y-1.5 max-h-80 overflow-y-auto scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10 pr-1">
                  {testResult.map((res, idx) => {
                    const style = getScoreStyle(res.marks, res.totalMarks);
                    return (
                      <div
                        key={idx}
                        className="grid grid-cols-8 items-center px-4 py-3 rounded-xl bg-white/[0.03] border border-white/[0.05]
                        hover:bg-white/[0.06] hover:border-rose-500/15 transition-all duration-200 group"
                      >
                        <p className="col-span-1 text-white/40 text-sm">
                          {idx + 1}
                        </p>

                        {/* Code badge */}
                        <div className="col-span-1 pr-1">
                          <span className="inline-block font-mono text-[11px] bg-white/[0.06] border border-white/10 text-white/60 px-1.5 py-0.5 rounded-md truncate max-w-full">
                            {res.subjectCode}
                          </span>
                        </div>

                        <p className="col-span-2 text-white/80 text-sm font-medium truncate pr-2">
                          {res.subjectName}
                        </p>
                        <p className="col-span-2 text-white/50 text-sm truncate pr-2">
                          {res.test}
                        </p>

                        {/* Marks with score color */}
                        <div className="col-span-1">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-bold ${style.bg} ${style.color}`}
                          >
                            {res.marks}
                          </span>
                        </div>

                        <p className="col-span-1 text-white/40 text-sm">
                          {res.totalMarks}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Body;
