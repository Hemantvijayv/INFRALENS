import React, { useState, useEffect } from 'react';
import axios from 'axios'; // 🚀 Axios imported for high performance pipeline sync

const Stats = () => {
  // 🔄 State holding data blocks linked with initial server states
  const [statsData, setStatsData] = useState([
    { number: "0", label: "Ongoing Projects", icon: "🏗️" },
    { number: "0", label: "Completed Works", icon: "✅" },
    { number: "0", label: "Traffic Alerts", icon: "⚠️" },
    { number: "0", label: "Monitored Areas", icon: "📍" }
  ]);
  
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const baseUrl = "http://localhost:3000"; 
    
    const projectsEndpoint = `${baseUrl}/project/getAll`;
    const alertsEndpoint = `${baseUrl}/alert/allAlert`;

    const fetchAllStats = async () => {
      try {
        // 🔑 Token configuration setup (Safe fallback for non-users/guests)
        const token = localStorage.getItem("token") || "";
        
        const config = {
          headers: {
            Authorization: `Bearer ${token}`
          }
        };

        // 🚀 Parallel asynchronous server handshake via Axios
        const [projectsRes, alertsRes] = await Promise.all([
          axios.get(projectsEndpoint, config),
          axios.get(alertsEndpoint, config)
        ]);

        let ongoingCount = 0;
        let completedCount = 0;
        let uniqueAreas = 0;
        let activeAlertsCount = 0;

        // 1. Processing Projects Data
        if (projectsRes.data && projectsRes.data.projects) {
          const allProjects = projectsRes.data.projects;
          ongoingCount = allProjects.filter(p => p.status?.toLowerCase() === "ongoing").length;
          completedCount = allProjects.filter(p => p.status?.toLowerCase() === "completed").length;
          uniqueAreas = [...new Set(allProjects.map(p => p.city))].filter(Boolean).length;
        }

        // 2. Processing Alerts Data (🎯 FIXED: Reading properly from alertsRes pipeline)
        if (alertsRes.data) {
          const alertData = alertsRes.data;
          const alertsList = alertData.alerts || alertData;
          if (Array.isArray(alertsList)) {
            activeAlertsCount = alertsList.length;
          }
        }

        // 🎯 Setting exact dynamic results right into respective matrix blocks
        setStatsData([
          { number: ongoingCount.toString(), label: "Ongoing Projects", icon: "🏗️" },
          { number: completedCount.toString(), label: "Completed Works", icon: "✅" },
          { number: activeAlertsCount.toString(), label: "Traffic Alerts", icon: "⚠️" },
          { number: uniqueAreas > 0 ? uniqueAreas.toString() : "0", label: "Monitored Areas", icon: "📍" }
        ]);

      } catch (error) {
        console.error("Axios pipeline sync failed:", error.response?.status || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchAllStats();
  }, []);

  // 🎨 GOVT PASTEL SCHEME (v4 Dark Engine Built-in)
  const govBoxThemes = [
    { 
      boxBg: "bg-[#f0f4f8] dark:bg-slate-900/60 border-[#d9e2ec] dark:border-blue-900/40", 
      textTone: "text-[#0b69a3] dark:text-blue-400", 
      iconBg: "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 border-blue-100 dark:border-blue-900/50" 
    },
    { 
      boxBg: "bg-[#f1fbf7] dark:bg-slate-900/60 border-[#d1f2e5] dark:border-emerald-900/40", 
      textTone: "text-[#107b53] dark:text-emerald-400", 
      iconBg: "bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/50" 
    },
    { 
      boxBg: "bg-[#fff9f2] dark:bg-slate-900/60 border-[#ffe8cc] dark:border-amber-900/40", 
      textTone: "text-[#b25e00] dark:text-amber-400", 
      iconBg: "bg-white dark:bg-slate-800 text-amber-600 dark:text-amber-400 border-amber-100 dark:border-amber-900/50" 
    },
    { 
      boxBg: "bg-[#f8fafc] dark:bg-slate-900/60 border-[#e2e8f0] dark:border-slate-800", 
      textTone: "text-[#334155] dark:text-slate-300", 
      iconBg: "bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700" 
    }
  ];

  return (
    <section className="w-full bg-slate-50 dark:bg-slate-950 py-24 relative select-none transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        
        {/* TITLE */}
        <div className="mx-auto max-w-3xl text-center mb-16">
          <p className="text-xs font-black text-blue-800 dark:text-blue-400 uppercase tracking-widest font-mono mb-2">
            National Infrastructure Dashboard
          </p>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white sm:text-4xl tracking-tight leading-tight transition-colors">
            The Pulse of Our City
          </h2>
          <div className="w-16 h-[4px] bg-orange-500 mx-auto mt-4 rounded-full shadow-sm" />
        </div>

        {/* BOX GRID MATRIX */}
        <div className="mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:max-w-none">
          {statsData.map((stat, index) => {
            const theme = govBoxThemes[index] || govBoxThemes[0];

            return (
              <div 
                key={index}
                className={`group flex flex-col items-center justify-center text-center p-8 rounded-3xl border transition-all duration-300 hover:-translate-y-1.5 active:scale-98 cursor-pointer ${theme.boxBg}`}
                style={{
                  boxShadow: "0px 15px 35px rgba(0, 0, 0, 0.03), 0px 3px 10px rgba(0, 0, 0, 0.01)"
                }}
              >
                {/* Official Feed Badge */}
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest font-mono">
                    {loading ? "Syncing..." : "Official Feed"}
                  </span>
                </div>

                {/* 🔢 Dynamic Number Text inside its themed block */}
                <span className={`block text-4xl font-black tracking-tight sm:text-5xl mb-3 transition-all duration-300 group-hover:scale-105 ${theme.textTone} ${loading ? 'animate-pulse opacity-40' : ''}`}>
                  {stat.number}
                </span>

                {/* Lower Badge holding the original icon structure */}
                <div className={`mt-1 flex items-center gap-2 py-1.5 px-3 rounded-xl border ${theme.iconBg} shadow-sm transition-all duration-300 group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 dark:group-hover:bg-white dark:group-hover:text-slate-900 dark:group-hover:border-white`}>
                  <span className="text-sm filter drop-shadow-sm">{stat.icon}</span>
                  <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-wider">
                    {stat.label}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Stats;