import React, { useState, useEffect } from "react";
import ProjectHeader from "../components/project/ProjectHeader";
import ProjectFilters from "../components/project/ProjectFilters";
import ProjectCard from "../components/project/ProjectCard"; 
import axios from "axios";
import { useProjects } from "../context/ProjectContext"; // 👈 1. Context import kiya

const Projects = () => {
  const { currentAdmin } = useProjects(); // 👈 2. Logged-in user ka data nikala
  
  // 💡 3. Agar user login hai aur uski city hai toh wo rakho, warna "Portal Complex"
  const [city, setCity] = useState(() => {
    return currentAdmin?.city || "Portal Complex";
  });
  
  const [projects, setProjects] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [selectedStatus, setSelectedStatus] = useState("All");

  useEffect(() => {
    // 💡 4. Agar login hone ke baad city state update nahi hui, toh use sync karo
    if (currentAdmin?.city) {
      setCity(currentAdmin.city);
    }

    const fetchPortalData = async () => {
      try {
        setLoading(true);
        const response = await axios.get("http://localhost:3000/api/projects", {
          withCredentials: true,
        });

        if (response.data) {
          setProjects(response.data);
        }
      } catch (error) {
        console.error("Backend se data fetch nahi ho paya:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPortalData();
  }, [currentAdmin]); // 👈 5. Dependency array me currentAdmin dala taaki user badalne pe city badal jaye

  // Counts Calculation
  const totalAll = projects ? projects.length : 0;
  const totalOngoing = projects ? projects.filter((p) => p.status === "Ongoing").length : 0;
  const totalCompleted = projects ? projects.filter((p) => p.status === "Completed").length : 0;

  const dynamicCounts = {
    all: totalAll,
    ongoing: totalOngoing,
    completed: totalCompleted,
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 selection:bg-orange-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        
        {/* Header Component */}
        <ProjectHeader city={city} />

        {/* Filters Component */}
        <ProjectFilters
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          counts={dynamicCounts}
        />

        {/* 🧱 PROJECT CARDS GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {loading ? (
            <div className="col-span-full text-center py-12 text-slate-500">
              Loading projects...
            </div>
          ) : (
            projects && projects
              .filter(project => selectedStatus === "All" || project.status === selectedStatus)
              .map((project, index) => (
                <ProjectCard key={project._id || index} project={project} />
              ))
          )}
        </div>

      </div>
    </div>
  );
};

export default Projects;