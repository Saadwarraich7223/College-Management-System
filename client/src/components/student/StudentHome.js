import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { getNotice } from "../../redux/actions/adminActions";
import {
  getAttendance,
  getSubject,
  getTestResult,
} from "../../redux/actions/studentActions";

import Body from "./Body";
import Header from "./Header";
import Sidebar from "./Sidebar";

const StudentHome = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getSubject(user.result.department, user.result.year));
    dispatch(
      getTestResult(
        user.result.department,
        user.result.year,
        user.result.section,
      ),
    );
    dispatch(
      getAttendance(
        user.result.department,
        user.result.year,
        user.result.section,
      ),
    );
    dispatch(getNotice());
  }, [dispatch]);

  return (
    <div className="flex flex-col bg-[#0d0f14] h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-[#13151c] border-r border-white/5 overflow-y-auto flex-shrink-0">
          <Sidebar />
        </div>

        {/* Body */}
        <div className="flex-1 bg-[#0d0f14] overflow-y-auto p-6 relative">
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-700/10 rounded-full blur-[100px] pointer-events-none" />

          {/* Page Content */}
          <Body />
        </div>
      </div>
    </div>
  );
};

export default StudentHome;
