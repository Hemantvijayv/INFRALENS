import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom'; 
import { LayoutDashboard, PlusCircle, FolderOpen, Bell, Settings, LogOut, Menu, X } from 'lucide-react'; 
import { useProjects } from '../../context/ProjectContext';

const Sidebar = () => {
  const { currentAdmin, logout } = useProjects();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false); // Mobile toggle ke liye

  const getInitials = (name) => {
    if (!name) return "AD";
    return name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      {/* Mobile Toggle Button (Sirf mobile par dikhega) */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-slate-900 text-white rounded-lg"
      >
        {isOpen ? <X /> : <Menu />}
      </button>

      {/* Overlay jab sidebar open ho */}
      {isOpen && <div className="md:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setIsOpen(false)}></div>}

      {/* Sidebar Component */}
      <aside className={`fixed md:relative z-40 w-64 bg-slate-900 text-slate-400 flex flex-col justify-between p-4 h-screen transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        
        <div>
          <div className="mb-8 px-2 pt-12 md:pt-0">
            <h1 className="text-xl font-bold text-amber-600">InfraLens</h1>
            <p className="text-xs text-slate-500">Enterprise Admin</p>
          </div>

          <nav className="space-y-1">
            {[
              { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
              { to: "/add-project", icon: PlusCircle, label: "Add Project" },
              { to: "/all-projects", icon: FolderOpen, label: "All Projects" },
              { to: "/alerts", icon: Bell, label: "Alerts" },
              { to: "/settings", icon: Settings, label: "Settings" }
            ].map((item) => (
              <NavLink 
                key={item.to}
                to={item.to} 
                onClick={() => setIsOpen(false)} // Click hote hi band ho jaye
                className={({ isActive }) => `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${isActive ? 'bg-blue-600 text-white' : 'hover:bg-slate-800'}`}
              >
                <item.icon className="w-5 h-5" /> <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="space-y-4">
          <button onClick={handleLogout} className="flex w-full items-center space-x-4 text-slate-400 hover:text-white px-2 py-2.5">
            <LogOut className="w-5 h-5" /> <span>Logout</span>
          </button>

          <div className="flex items-center space-x-4 pt-4 border-t border-slate-800">
            <div className="w-11 h-11 rounded-full bg-slate-800 flex items-center justify-center text-white font-bold">
              <span className="text-sm">{getInitials(currentAdmin?.name)}</span>
            </div>
            <div>
              <p className="text-sm font-bold text-white">{currentAdmin?.name}</p>
              <p className="text-xs text-slate-500">{currentAdmin?.role}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;