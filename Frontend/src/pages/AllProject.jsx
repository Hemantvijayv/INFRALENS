import React, { useState } from 'react';
import { useProjects } from '../context/ProjectContext';
import { 
  Bell, 
  Folder, 
  MapPin, 
  Calendar, 
  Plus, 
  Search, 
  SlidersHorizontal,
  Pencil,
  Trash2,
  Check,
  X
} from 'lucide-react';
import Sidebar from '../components/admin/Sidebar';
import { useNavigate } from 'react-router-dom';

export default function AllProjects() {
  const { projects, deleteProject, updateProject } = useProjects(); 
  const navigate = useNavigate();

  // --- EDITING STATES ---
  const [editingId, setEditingId] = useState(null); // Kis row ko edit kar rahe hain uski ID (_id synced)
  const [editFormData, setEditFormData] = useState({}); // Edit karte waqt ka temporary data

  // Edit mode start karne ke liye function
  const startEditing = (project) => {
    setEditingId(project._id); // Changed to match MongoDB _id
    setEditFormData({ ...project }); // Purana saara data form me copy kar diya
  };

  // Cancel karne ke liye
  const cancelEditing = () => {
    setEditingId(null);
    setEditFormData({});
  };

  // Input change handle karne ke liye
  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Save changes handle karne ke liye
  const handleSave = (id) => {
    updateProject(id, editFormData); // Context ka update function call kiya
    setEditingId(null); // Edit mode off
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-50 text-green-700 border-green-100';
      case 'At Risk': return 'bg-red-50 text-red-700 border-red-100';
      case 'Delayed': return 'bg-amber-50 text-amber-700 border-amber-100';
      default: return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  return (
    <div className="flex h-screen bg-gray-50 text-slate-800 font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="w-96 relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </span>
            <input type="text" placeholder="Search through projects..." className="w-full bg-gray-100 pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none" />
          </div>
          
          <div className="flex items-center space-x-6">
            <button className="text-gray-500 hover:text-gray-700 p-1 rounded-full relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="flex items-center space-x-3 border-l border-gray-200 pl-4">
              
                
            </div>
          </div>
        </header>

        {/* Content Container */}
        <div className="p-8 max-w-7xl w-full mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">All Projects</h2>
              <p className="text-sm text-gray-500">View and manage all urban development portfolios.</p>
            </div>
            <button onClick={() => navigate('/add-project')} className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium shadow-sm">
              <Plus className="w-4 h-4" />
              <span>Add New Project</span>
            </button>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-gray-50/50">
              <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">Showing {projects ? projects.length : 0} Total Projects</span>
              <button className="flex items-center space-x-1.5 text-xs font-semibold text-gray-600 border border-gray-300 bg-white px-3 py-1.5 rounded-lg">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filters</span>
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-xs font-bold text-gray-400 uppercase bg-gray-50/30">
                    <th className="px-6 py-3.5">Project Details</th>
                    <th className="px-6 py-3.5">Timeline</th>
                    <th className="px-6 py-3.5">Current Status</th>
                    <th className="px-6 py-3.5">Budget Allocation</th>
                    <th className="px-6 py-3.5">Progress</th>
                    <th className="px-6 py-3.5 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                  {projects && projects.map((project, index) => {
                    const isEditing = editingId === project._id;

                    return (
                      <tr key={project._id || index} className="hover:bg-gray-50/50 transition-colors group">
                        
                        {/* 1. PROJECT DETAILS (NAME & LOCATION) */}
                        <td className="px-6 py-4">
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
                              {project.projectImage ? <img src={project.projectImage} alt="Project" className="w-full h-full object-cover" /> : <Folder className="w-5 h-5 text-gray-400" />}
                            </div>
                            <div className="w-full">
                              {isEditing ? (
                                <div className="space-y-1.5 max-w-xs">
                                  <input 
                                    type="text" 
                                    name="projectName" 
                                    value={editFormData.projectName || ''} 
                                    onChange={handleEditInputChange}
                                    className="w-full border border-blue-500 rounded px-2 py-1 text-xs focus:outline-none"
                                  />
                                  <input 
                                    type="text" 
                                    name="location" 
                                    value={editFormData.location || ''} 
                                    onChange={handleEditInputChange}
                                    className="w-full border border-blue-400 rounded px-2 py-1 text-[11px] text-gray-600 focus:outline-none"
                                  />
                                </div>
                              ) : (
                                <>
                                  <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{project.projectName}</h4>
                                  <div className="flex items-center space-x-1 text-xs text-gray-500 mt-0.5">
                                    <MapPin className="w-3 h-3 text-gray-400" />
                                    <span>{project.location}, {project.city}</span>
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* 2. TIMELINE DATES */}
                        <td className="px-6 py-4 text-gray-600 whitespace-nowrap">
                          {isEditing ? (
                            <div className="flex flex-col space-y-1 max-w-[130px]">
                              <input 
                                type="date" 
                                name="startDate" 
                                value={editFormData.startDate || ''} 
                                onChange={handleEditInputChange}
                                className="border border-blue-400 rounded px-1.5 py-0.5 text-xs"
                              />
                              <input 
                                type="date" 
                                name="endDate" 
                                value={editFormData.endDate || ''} 
                                onChange={handleEditInputChange}
                                className="border border-blue-400 rounded px-1.5 py-0.5 text-xs"
                              />
                            </div>
                          ) : (
                            <div className="flex items-center space-x-1.5 text-xs font-medium">
                              <Calendar className="w-3.5 h-3.5 text-gray-400" />
                              <span>{project.startDate || 'N/A'}</span>
                              <span className="text-gray-400">to</span>
                              <span>{project.endDate || 'N/A'}</span>
                            </div>
                          )}
                        </td>

                        {/* 3. CURRENT STATUS */}
                        <td className="px-6 py-4 whitespace-nowrap">
                          {isEditing ? (
                            <select 
                              name="status" 
                              value={editFormData.status || 'Ongoing'} 
                              onChange={handleEditInputChange}
                              className="border border-blue-400 rounded px-2 py-1 text-xs bg-white"
                            >
                              <option>Ongoing</option>
                              <option>Completed</option>
                              <option>At Risk</option>
                              <option>Delayed</option>
                            </select>
                          ) : (
                            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${getStatusBadgeClass(project.status)}`}>
                              {project.status}
                            </span>
                          )}
                        </td>

                        {/* 4. BUDGET ALLOCATION */}
                        <td className="px-6 py-4 font-semibold text-gray-900 whitespace-nowrap">
                          {isEditing ? (
                            <div className="relative max-w-[100px]">
                              <span className="absolute inset-y-0 left-0 pl-2 flex items-center text-xs text-gray-400">₹</span>
                              <input 
                                type="number" 
                                name="budget" 
                                value={editFormData.budget || ''} 
                                onChange={handleEditInputChange}
                                className="w-full border border-blue-400 rounded pl-5 pr-1 py-1 text-xs focus:outline-none"
                              />
                            </div>
                          ) : (
                            <div className="text-xs"><span className="text-gray-400 mr-0.5">₹</span>{project.budget ? Number(project.budget).toLocaleString('en-IN') : '0.00'}</div>
                          )}
                        </td>

                        {/* 5. PROGRESS SLIDER BAR */}
                        <td className="px-6 py-4 whitespace-nowrap w-40">
                          <div className="flex flex-col space-y-1">
                            <span className="text-xs font-bold text-gray-700">
                              {isEditing ? `${editFormData.progress || 0}%` : `${project.progress}%`}
                            </span>
                            {isEditing ? (
                              <input 
                                type="range" 
                                name="progress" 
                                min="0" 
                                max="100" 
                                value={editFormData.progress || 0} 
                                onChange={handleEditInputChange}
                                className="w-full h-1.5 accent-blue-600 cursor-pointer"
                              />
                            ) : (
                              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                <div className="bg-blue-600 h-full rounded-full" style={{ width: `${project.progress}%` }}></div>
                              </div>
                            )}
                          </div>
                        </td>

                        {/* 6. ACTION BUTTONS (DYNAMICS SWITCH) */}
                        <td className="px-6 py-4 text-center whitespace-nowrap">
                          {isEditing ? (
                            <div className="flex items-center justify-center space-x-1.5">
                              {/* Save Button */}
                              <button 
                                onClick={() => handleSave(project._id)}
                                className="p-1.5 text-white bg-green-600 hover:bg-green-700 rounded-lg transition-colors shadow-sm"
                                title="Save Changes"
                              >
                                <Check className="w-3.5 h-3.5" />
                              </button>
                              {/* Cancel Button */}
                              <button 
                                onClick={cancelEditing}
                                className="p-1.5 text-gray-500 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                                title="Cancel"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center space-x-2">
                              {/* Edit Trigger Button */}
                              <button 
                                onClick={() => startEditing(project)}
                                className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                title="Edit Entire Project"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>

                              {/* Delete Button */}
                              <button 
                                onClick={() => deleteProject(project._id)}
                                className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                title="Delete Project"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}