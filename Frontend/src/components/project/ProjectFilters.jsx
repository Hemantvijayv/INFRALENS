import React from "react";

// Props ke naam vahi rakhe hain jo Projects.jsx se aa rahe hain
const ProjectFilters = ({ selectedStatus, setSelectedStatus, counts }) => {
  const { all = 0, ongoing = 0, completed = 0 } = counts || {};

  // IDs ko "All", "Ongoing", "Completed" kar diya takki database ke status se match ho jaye
  const tabs = [
    { id: "All", label: "All Projects", count: all, activeStyles: "bg-slate-900 text-white shadow-md shadow-slate-900/10" },
    { id: "Ongoing", label: "Ongoing", count: ongoing, activeStyles: "bg-orange-500 text-white shadow-md shadow-orange-500/20" },
    { id: "Completed", label: "Completed", count: completed, activeStyles: "bg-emerald-600 text-white shadow-md shadow-emerald-600/20" },
  ];

  return (
    <div className="mt-8 bg-white p-2 rounded-2xl border border-slate-200/60 shadow-sm flex flex-wrap gap-2 items-center">
      {tabs.map((tab) => {
        // Ab selectedStatus aur tab.id ekdum sahi compare honge
        const isActive = selectedStatus === tab.id;

        return (
          <button
            key={tab.id}
            onClick={() => setSelectedStatus(tab.id)} // Sahi function call
            className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm font-bold transition-all duration-200 active:scale-95 whitespace-nowrap ${
              isActive 
                ? tab.activeStyles 
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
            }`}
          >
            {/* Tab Text */}
            <span>{tab.label}</span>

            {/* Dynamic Pill Counter */}
            <span className={`text-xs px-2 py-0.5 rounded-md font-extrabold ${
              isActive 
                ? "bg-white/20 text-white" 
                : "bg-slate-100 text-slate-500"
            }`}>
              {tab.count}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default ProjectFilters;