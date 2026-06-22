import React from 'react';
import PurposeCard from './PurposeCard';

const Vision = () => {
  // 🔥 CONTENT IS 100% STRICTLY EXACTLY THE SAME AS YOU PROVIDED
  const purposeData = [
    {
      title: "Mission",
      icon: "🎯",
      textColor: "text-[#107b53] dark:text-emerald-400", // Official Deep Mint Text
      bgColor: "bg-[#107b53]",       // Top line bar color
      iconRing: "bg-emerald-50 dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50",
      description: "To bring complete transparency to city works. We give you live tracking, clear cost updates, and progress logs for every local construction project."
    },
    {
      title: "Vision",
      icon: "👁️",
      textColor: "text-[#0b69a3] dark:text-blue-400", // Official Deep Blue Text
      bgColor: "bg-[#0b69a3]",
      iconRing: "bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 border-blue-100 dark:border-blue-900/50",
      description: "To build a smart community where road block delays are minimized. We connect residents with automated updates to keep your travel fast and smooth."
    },
    {
      title: "Values",
      icon: "💎",
      textColor: "text-[#b25e00] dark:text-amber-400", // Official Deep Saffron Text
      bgColor: "bg-[#b25e00]",
      iconRing: "bg-orange-50 dark:bg-slate-800 text-orange-700 dark:text-orange-400 border-orange-100 dark:border-orange-900/50",
      description: "Honesty and reliability drive us. We ensure accurate administrative details sit side-by-side with genuine, verified citizen feedback."
    }
  ];

  return (
    // 🚀 FIXED: Combined nested layouts into one unified semantic section with smooth v4 theme controls
    <section className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white py-28 relative overflow-hidden select-none border-b border-slate-200/50 dark:border-slate-900 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* 🚀 TWO-COLUMN SPLIT GRID LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-start">
          
          {/* 🎯 LEFT SIDE: FIXED GOVERNMENT STYLE COOL TITLE BLOCK */}
          <div className="lg:col-span-1 lg:sticky lg:top-10 text-center lg:text-left">
            <p className="text-xs font-black text-blue-800 dark:text-blue-400 uppercase tracking-widest font-mono mb-2">
              Strategic Core Framework
            </p>
            <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight sm:text-5xl transition-colors">
              Why Infralens Exists
            </h2>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400 font-medium leading-relaxed">
              The core principles and guidelines that drive our platform to serve the public and maintain complete transparency.
            </p>
            {/* National Saffron Badge line under title */}
            <div className="w-16 h-[4px] bg-orange-500 mt-6 rounded-full shadow-sm mx-auto lg:mx-0" />
          </div>

          {/* 🚀 RIGHT SIDE: STACKED COMPACT CARDS */}
          <div className="lg:col-span-2 flex flex-col gap-8 w-full">
            {purposeData.map((item, index) => (
              <PurposeCard 
                key={index}
                title={item.title}
                icon={item.icon}
                textColor={item.textColor}
                bgColor={item.bgColor}
                iconRing={item.iconRing}
                description={item.description}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};

export default Vision;