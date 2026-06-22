import React, { useState, useEffect } from "react";
import AlertCard from "../components/alert/AlertCard";
import { useProjects } from "../context/ProjectContext"; 

const Alerts = () => {
  const { alerts, fetchAlerts } = useProjects(); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await fetchAlerts(); 
      setLoading(false);
    };
    loadData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased font-sans">
      <div className="max-w-4xl mx-auto px-4 py-10">
        
        <div className="pb-4 mb-6 border-b border-slate-200 flex items-center">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl animate-pulse">🚨</span>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              Alerts
            </h1>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12 text-xs font-bold text-slate-400 uppercase tracking-widest animate-pulse">
            Loading Feeds...
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {alerts && alerts.length > 0 ? (
              alerts.map((alert, index) => (
                <AlertCard key={alert._id || index} alert={alert} />
              ))
            ) : (
              <div className="text-center py-16 text-slate-400 text-xs font-bold bg-white border border-dashed rounded-xl">
                NO ACTIVE ALERTS
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Alerts;