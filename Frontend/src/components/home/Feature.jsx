import React from 'react';
import Card from './Card';

const Feature = () => {
  // 🔥 CONTENT IS 100% STRICTLY EXACTLY THE SAME AS YOU PROVIDED
  const softwareModules = [
    {
      icon: "🏗️",
      userHeading: "Project Tracker",
      description: "See what is being built around you. Check live building progress, cost details, and expected completion dates easily."
    },
    {
      icon: "🚧",
      userHeading: "Traffic Alerts",
      description: "Avoid delays on the road! Get instant notifications for any blocked roads and find clear alternative routes."
    },
    {
      icon: "🔔",
      userHeading: "Local Notifications",
      description: "Save your area location to receive automatic updates on your dashboard layout whenever a new public project starts near you."
    },
    {
      icon: "⭐",
      userHeading: "Dual Ratings",
      description: "Check trusted official government grading side-by-side with genuine public star ratings and feedback reviews."
    }
  ];

  return (
    // 🚀 FIXED: Combined double section syntax and added seamless Tailwind v4 theme switching mechanics
    <section className="w-full bg-white dark:bg-slate-950 text-slate-900 dark:text-white py-28 relative overflow-hidden select-none transition-colors duration-300">
      
      {/* 🌓 DYNAMIC BACKGROUND MESH GLOW: Adapts automatically based on light/dark viewport state */}
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-gradient-to-tr from-violet-100/40 via-pink-100/30 to-blue-100/40 dark:from-violet-950/20 dark:via-pink-950/10 dark:to-blue-950/20 rounded-full blur-3xl pointer-events-none transition-all duration-300" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative z-10">
        
        {/* Title Section with fixed multi-theme contrast */}
        <div className="mx-auto max-w-3xl text-center mb-24">
          <h2 className="text-4xl font-black text-slate-900 dark:text-white sm:text-5xl tracking-tight leading-tight transition-colors">
            Everything you can do
          </h2>
          <p className="mt-4 text-sm text-slate-400 dark:text-slate-500 font-medium max-w-md mx-auto transition-colors">
            A simple, clean portal built to keep you informed about your city's growth.
          </p>
        </div>

        {/* 🚀 ASYMMETRIC STAGGERED GRID MAPPED DIRECTLY FROM IMAGE_FD91E1.PNG */}
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 sm:grid-cols-2 lg:max-w-none lg:grid-cols-4 items-start">
          {softwareModules.map((module, index) => (
            <Card 
              key={index}
              index={index}
              icon={module.icon}
              userHeading={module.userHeading}
              description={module.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Feature;