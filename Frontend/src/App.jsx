import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ProjectProvider, useProjects } from './context/ProjectContext';

// --- ADMIN PAGES ---
import AdminDashboard from './pages/AdminDashboard';
import CreateProject from './pages/CreateProject';
import AllProjects from './pages/AllProject';
import AlertsPage from './pages/AlertsPage';
import SettingsPage from './pages/SettingPage';

// --- USER SIDE PAGES ---
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Projects from './pages/Projects';
import Alerts from './pages/Alerts';

// ================= PROTECTION GATES =================

const LoadingGuard = ({ children }) => {
  const { loading } = useProjects();
  if (loading) return <div className="flex h-screen items-center justify-center">Loading Application...</div>;
  return children;
};

const AdminRoute = ({ children }) => {
  const { currentAdmin } = useProjects();
  if (!currentAdmin || currentAdmin.role !== "admin") return <Navigate to="/login" replace />;
  return children;
};

const UserRoute = ({ children }) => {
  const { currentAdmin } = useProjects();
  if (!currentAdmin) return <Navigate to="/login" replace />;
  return children;
};

// ================= ROUTING COMPONENT =================
function AppRoutes() {
  const { currentAdmin } = useProjects();

  return (
    <LoadingGuard>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={currentAdmin?.role === "admin" ? <Navigate to="/dashboard" replace /> : <Home />} />
        <Route path="/login" element={!currentAdmin ? <Login /> : <Navigate to={currentAdmin.role === "admin" ? "/dashboard" : "/"} replace />} />
        <Route path="/register" element={<Register />} />

        {/* User Protected */}
        <Route path="/projects" element={<UserRoute><Projects /></UserRoute>} />
        <Route path="/user-alerts" element={<UserRoute><Alerts /></UserRoute>} />

        {/* Admin Protected */}
        <Route path="/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
        <Route path="/add-project" element={<AdminRoute><CreateProject /></AdminRoute>} />
        <Route path="/all-projects" element={<AdminRoute><AllProjects /></AdminRoute>} />
        <Route path="/alerts" element={<AdminRoute><AlertsPage /></AdminRoute>} />
        <Route path="/settings" element={<AdminRoute><SettingsPage /></AdminRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </LoadingGuard>
  );
}

// ================= MAIN APP =================
export default function App() {
  return (
    <Router>
      <ProjectProvider>
        <AppRoutes />
      </ProjectProvider>
    </Router>
  );
}