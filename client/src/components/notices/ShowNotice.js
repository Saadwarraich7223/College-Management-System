import React from "react";

const ShowNotice = ({ notice }) => {
  return (
    <div className="flex flex-col space-y-4 p-4 bg-gray-800 border border-white/[0.05] rounded-xl shadow-md h-full">
      {/* Header: From + Date */}
      <div className="flex justify-between items-center">
        <h1 className="text-white/80 text-sm">
          <span className="font-semibold">From: </span>
          {notice.from}
        </h1>
        <h1 className="text-white/50 text-xs">{notice.date}</h1>
      </div>

      {/* Topic */}
      <h1 className="text-white font-bold text-lg text-center truncate">
        {notice.topic}
      </h1>

      {/* Content */}
      <div className="text-white/60 text-sm overflow-y-auto max-h-64 scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10">
        {notice.content}
      </div>
    </div>
  );
};

export default ShowNotice;
