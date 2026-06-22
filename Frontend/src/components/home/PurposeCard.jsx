import React from 'react';

const PurposeCard = ({ title, description, textColor, bgColor, icon, iconRing }) => {
  return (
    <div 
      // 🔥 CRISP WHITE FRAME WITH TOP ACCENT BAR
      className="group flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left bg-white rounded-3xl p-8 border border-slate-100 relative overflow-hidden transition-all duration-300 gap-6 cursor-pointer select-none hover:border-slate-300/80 hover:-translate-y-1 active:scale-[0.99]"
      style={{
        // 🚀 ALWAYS-ON PERMANENT DEEP SOFT SHADOW
        boxShadow: "0px 20px 45px rgba(15, 23, 42, 0.04), 0px 4px 12px rgba(15, 23, 42, 0.01)"
      }}
    >
      
      {/* Dynamic Top-Bar Color Strip (Adds the premium official web highlight line) */}
      <div className={`absolute top-0 inset-x-0 h-[4px] ${bgColor}`} />
      
      {/* Left Icon Token Ring */}
      <div className="transform transition-transform duration-300 group-hover:scale-105 shrink-0 mt-1">
        <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center text-xl shadow-sm bg-white ${iconRing}`}>
          {icon}
        </div>
      </div>

      {/* Content Segments */}
      <div className="flex-1">
        <h3 className={`text-xl font-black uppercase tracking-wider ${textColor} mb-2`}>
          {title}
        </h3>
        
        {/* Description Body: 100% untouched english string array */}
        <p className="text-sm text-slate-600 leading-relaxed font-semibold">
          {description}
        </p>
      </div>

    </div>
  );
};

export default PurposeCard;