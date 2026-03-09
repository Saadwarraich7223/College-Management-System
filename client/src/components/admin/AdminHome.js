import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import {
  getAllStudent,
  getAllFaculty,
  getAllAdmin,
  getAllDepartment,
  getNotice,
} from "../../redux/actions/adminActions";
import Body from "./Body";
import Header from "./Header";
import Sidebar from "./Sidebar";

const AdminHome = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getAllStudent());
    dispatch(getAllFaculty());
    dispatch(getAllAdmin());
    dispatch(getAllDepartment());
    dispatch(getNotice());
  }, [dispatch]);

  return (
    <div className="flex flex-col bg-[#0d0f14] h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-64 bg-[#13151c] border-r border-white/5 overflow-y-auto flex-shrink-0">
          <Sidebar />
        </div>

        {/* Body */}
        <div className="flex-1 bg-[#0d0f14] overflow-y-auto p-6 relative">
          {/* Subtle ambient glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-700/10 rounded-full blur-[100px] pointer-events-none" />
          <Body />
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
