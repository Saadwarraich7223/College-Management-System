import React from "react";
import Body from "./Body";
import Header from "../../../Header";

const FirstTimePassword = () => {
  return (
    <div className="flex flex-col bg-[#0d0f14] h-screen overflow-hidden">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Body area only (no sidebar for first-time password page) */}
        <div className="flex-1 bg-[#0d0f14] overflow-y-auto p-6 relative flex items-center justify-center">
          {/* Ambient glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-700/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="w-full max-w-md">
            <Body />
          </div>
        </div>
      </div>
    </div>
  );
};

export default FirstTimePassword;
