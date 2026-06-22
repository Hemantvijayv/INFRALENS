import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ProjectHeader = ({ city }) => {
  const [alertCount, setAlertCount] = useState(0);
  const [showPopup, setShowPopup] = useState(false); // 👈 Popup control state
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAlertCount = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/alerts", {
          withCredentials: true,
        });
        if (response.data && response.data.alerts) {
          setAlertCount(response.data.alerts.length);
        }
      } catch (error) {
        console.error("Count fetch karne me dikkat aayi:", error);
      }
    };
    fetchAlertCount();
  }, []);

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-6 border-b border-slate-100 gap-4 bg-transparent">
      
      {/* LEFT: Identity */}
      <div className="flex items-center gap-3">
        <div className="flex items-center justify-center bg-orange-500 w-10 h-10 rounded-xl shadow-sm">
          <span className="text-xl text-white">📍</span>
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            {city || "Loading City..."} <span className="text-orange-500">InfraLens</span>
          </h1>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-0.5">
            Official Development Portal
          </p>
        </div>
      </div>

      {/* RIGHT: Action Buttons */}
      <div className="flex items-center gap-3 self-stretch sm:self-auto justify-end relative">
        
        {/* NOTIFICATIONS: Clickable Popup Button */}
        <div 
          onClick={() => setShowPopup(!showPopup)} // 👈 Popup toggle
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition-colors px-4 py-2 rounded-xl shadow-sm cursor-pointer active:scale-95"
        >
          <span className="text-lg">🔔</span>
          <span className="text-xs font-bold text-white">3 Live Updates</span>
        </div>

        {/* 💡 PROFESSIONAL POPUP MESSAGE */}
        {showPopup && (
          <div className="absolute top-12 right-36 w-64 p-4 bg-white border border-slate-200 rounded-xl shadow-2xl z-50 animate-fadeIn">
            <h4 className="text-sm font-bold text-slate-800 mb-1">Live Notifications</h4>
            <p className="text-xs text-slate-600 leading-relaxed mb-3">
              We are currently crafting our real-time notification system. We will notify you once new project alerts are live!
            </p>
            <button 
              onClick={() => setShowPopup(false)}
              className="text-xs text-blue-600 font-bold hover:underline"
            >
              Dismiss
            </button>
          </div>
        )}

        {/* ALERTS: High-Impact */}
        <div onClick={() => navigate("/alert")} className="flex items-center gap-2 bg-red-600 hover:bg-red-700 transition-colors px-4 py-2 rounded-xl shadow-sm cursor-pointer active:scale-95">
          <span className="text-lg animate-pulse">🚨</span>
          <span className="text-xs font-extrabold text-white">
            {alertCount} Critical Alerts
          </span>
        </div>

      </div>
    </div>
  );
};

export default ProjectHeader;