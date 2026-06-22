import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// Global Axios Config
axios.defaults.withCredentials = true;

const ProjectContext = createContext();

const API_URL = 'http://localhost:3000/api/projects';
const ALERT_API_URL = 'http://localhost:3000/api/alerts';
const AUTH_ME_URL = 'http://localhost:3000/api/auth/me';

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [currentAdmin, setCurrentAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Storage Sync
  useEffect(() => {
    const savedUser = localStorage.getItem("loggedInUser");
    if (savedUser) setCurrentAdmin(JSON.parse(savedUser));
  }, []);

  useEffect(() => {
    if (currentAdmin) {
      localStorage.setItem("loggedInUser", JSON.stringify(currentAdmin));
    } else {
      localStorage.removeItem("loggedInUser");
    }
  }, [currentAdmin]);

  // ✅ YE WALA EFFECT SABSE IMPORTANT HAI (Data Refresh Logic)
  useEffect(() => {
    if (currentAdmin) {
      fetchProjects();
      fetchAlerts();
    } else {
      setProjects([]);
      setAlerts([]);
    }
  }, [currentAdmin]); 

  // 2. Google Login Check
 const checkGoogleLogin = async () => {
  try {
    const response = await axios.get(AUTH_ME_URL, { withCredentials: true });
    if (response.data) setCurrentAdmin(response.data);
  } catch (error) {
    // 💡 Yahan sirf 401 check karo aur error log mat karo
    if (error.response?.status === 401) {
      console.log("User is not logged in (Expected behavior).");
    } else {
      console.error("Auth check failed:", error);
    }
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    checkGoogleLogin();
  }, []);

  // 3. Actions
  const logout = async () => {
    try {
      await axios.post('http://localhost:3000/api/auth/logout');
      setCurrentAdmin(null);
      localStorage.removeItem("loggedInUser");
      window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const fetchProjects = async () => {
    try {
      const response = await axios.get(API_URL);
      setProjects(response.data.map(proj => ({ ...proj, id: proj._id })));
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };

  const fetchAlerts = async () => {
    try {
      const cityToFetch = currentAdmin?.city || "Jaipur";
      const response = await axios.get(`${ALERT_API_URL}?city=${cityToFetch}`);
      setAlerts(response.data.alerts || response.data);
    } catch (error) {
      console.error("Error fetching alerts:", error);
    }
  };

  const addProject = async (newProjectData) => {
    try {
      const formData = new FormData();
      Object.keys(newProjectData).forEach(key => {
        if(key === 'projectImageFile' && newProjectData[key]) {
          formData.append('projectImage', newProjectData[key]);
        } else {
          formData.append(key, newProjectData[key]);
        }
      });
      formData.append('city', newProjectData.city);
      await axios.post(API_URL, formData, { headers: { 'Content-Type': 'multipart/form-data' }});
      fetchProjects();
    } catch (error) {
      console.error("Error adding project:", error);
    }
  };

  const addAlert = async (newAlertData) => {
    try {
      await axios.post(ALERT_API_URL, { ...newAlertData, city: currentAdmin?.city || "Jaipur" });
      fetchAlerts();
    } catch (error) {
      console.error("Error adding alert:", error);
    }
  };

  const deleteProject = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchProjects();
    } catch (error) {
      console.error("Error deleting project:", error);
    }
  };

  const updateProject = async (id, updatedData) => {
    try {
      await axios.put(`${API_URL}/${id}`, updatedData);
      fetchProjects();
    } catch (error) {
      console.error("Error updating project:", error);
    }
  };

  

const deleteAlert = async (id) => {
  try {
    await axios.delete(`${ALERT_API_URL}/${id}`);
    // 💡 State update: Jo alert delete hua use list se nikal do
    setAlerts(prev => prev.filter(alert => alert._id !== id));
  } catch (error) {
    console.error("Error deleting alert:", error);
    alert("Alert delete nahi ho paya!");
  }
};

  return (
    <ProjectContext.Provider value={{ 
      projects, addProject, deleteProject, updateProject,
      alerts, addAlert,deleteAlert, fetchAlerts, 
      currentAdmin, setCurrentAdmin, logout, loading,
      adminCity: currentAdmin?.city || "Jaipur"
    }}>
      {children}
    </ProjectContext.Provider>
  );
};

export const useProjects = () => useContext(ProjectContext);