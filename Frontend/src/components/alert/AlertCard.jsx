import React from "react";

const AlertCard = ({ alert }) => {
  // ⏰ Live Time Ago Calculation Logic
  const getTimeAgo = (dateString) => {
    if (!dateString) return "JUST NOW";
    
    const now = new Date();
    const createdDate = new Date(dateString);
    const diffInMs = now - createdDate;
    
    const diffInMins = Math.floor(diffInMs / (1000 * 60));
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

    if (diffInMins < 1) return "JUST NOW";
    if (diffInMins < 60) return `${diffInMins}M AGO`;
    if (diffInHours < 24) return `${diffInHours}H AGO`;
    return `${diffInDays}D AGO`;
  };

  return (
    // 🔥 border-red-500 lagaya hai ekdum sharp aur solid red boundary ke liye
    <div className="bg-[#FFF5F5] border-2 border-red-500 rounded-xl p-5 shadow-sm flex flex-col gap-2 transition-transform duration-150 active:scale-[0.99]">
      
      {/* Title & Time Ago */}
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-extrabold text-[16px] text-slate-900 tracking-tight leading-snug flex-1">
          {alert.title}
        </h3>
        <span className="text-xs font-black text-slate-500 tracking-wider shrink-0 whitespace-nowrap mt-0.5">
          {getTimeAgo(alert.createdAt)}
        </span>
      </div>

      {/* Description */}
      <p className="text-slate-600 text-sm leading-relaxed font-medium">
        {alert.description}
      </p>

    </div>
  );
};

export default AlertCard;