import React from "react";

const Notice = ({ idx, notice, notFor }) => {
  if (notFor === notice.noticeFor) return null;

  return (
    <div
      className="flex items-center gap-3 p-3 rounded-xl bg-gray-800 border border-white/[0.05] 
                 hover:bg-emerald-600/10 transition-all duration-200 cursor-pointer"
    >
      {/* Indicator dot */}
      <div className="w-2 h-2 rounded-full bg-emerald-400/70 flex-shrink-0" />

      {/* Notice text */}
      <div className="flex flex-col overflow-hidden">
        <h1 className="font-semibold text-white text-sm truncate w-64">
          {notice.topic}
        </h1>
        <p className="text-white/50 text-xs truncate w-96">{notice.content}</p>
      </div>
    </div>
  );
};

export default Notice;
