import React from "react";

const ProjectCard = ({ project }) => {
  // Budget logic: Agar budget bada hai toh M mein dikhao, varna raw value
  const rawBudget = Number(project.budget) || 0;
  const displayBudget = rawBudget >= 1000000 
    ? `₹${(rawBudget / 1000000).toFixed(1)}M` 
    : `₹${rawBudget}`;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/80 overflow-hidden hover:shadow-md transition-all duration-300 flex flex-col">
      
      {/* Image & Status Section */}
      <div className="h-48 overflow-hidden relative bg-slate-100">
        <img
          src={project.projectImage ? encodeURI(project.projectImage) : "https://ik.imagekit.io/demo/medium_cafe_B1iTd9VbO.jpg"}
          alt={project.projectName || "Project"}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = "https://ik.imagekit.io/demo/medium_cafe_B1iTd9VbO.jpg";
          }}
        />
        <span className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold shadow-sm ${
          project.status === "Completed" ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
        }`}>
          {project.status}
        </span>
      </div>

      {/* Details Section */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-lg text-slate-800 line-clamp-1 mb-1">
            {project.projectName}
          </h3>
          <p className="text-slate-500 text-sm mb-4 flex items-center gap-1">
            📍 <span>{project.location}</span>
          </p>

          {/* Progress Bar */}
          <div className="mb-4">
            <div className="flex justify-between text-xs font-semibold text-slate-600 mb-1">
              <span>Progress</span>
              <span>{project.progress}%</span>
            </div>
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  project.status === "Completed" ? "bg-emerald-500" : "bg-orange-500"
                }`}
                style={{ width: `${project.progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-slate-100 pt-3 mt-2 flex justify-between items-center text-xs text-slate-500">
          <div>
            <p className="font-medium text-slate-700">{project.createdBy?.username || "Admin"}</p>
            <p className="text-[10px]">Project Leader</p>
          </div>
          <div className="text-right">
            <p className="font-semibold text-slate-700">{displayBudget}</p>
            <p className="text-[10px]">Budget</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;