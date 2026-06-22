import React, { useState, useRef } from 'react';
import { PlusCircle, UploadCloud, MapPin, ChevronDown } from 'lucide-react';
import { useProjects } from '../context/ProjectContext'; 
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/admin/Sidebar';

export default function CreateProject() {
  const { addProject, adminCity } = useProjects();
  const navigate = useNavigate();

  const [progress, setProgress] = useState(25);
  const [imagePreview, setImagePreview] = useState(null);
  const [projectImageFile, setProjectImageFile] = useState(null); // RAW FILE STORE KARNE KE LIYE
  const fileInputRef = useRef(null);

  // Form states
  const [projectName, setProjectName] = useState('');
  const [location, setLocation] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState('Ongoing');
  const [budget, setBudget] = useState('');

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProjectImageFile(file); // Backend ke liye raw file save ki
      setImagePreview(URL.createObjectURL(file)); // Frontend preview ke liye temporary blob link
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!projectName || !location) {
      alert("Please fill name and location fields!");
      return;
    }

    const newProjectData = {
      projectName,
      location,
      city: adminCity, 
      startDate,
      endDate,
      status,
      budget,
      progress,
      projectImageFile // Context ko raw file pass kar rahe hain
    };

    await addProject(newProjectData); 
    alert("Project Successfully Created & Saved to Database!");
    navigate('/dashboard'); 
  };

  return (
    <div className="flex h-screen bg-gray-50 text-slate-800 font-sans">
      <Sidebar/>
      <main className="flex-1 flex flex-col overflow-y-auto">
        <div className="p-8 max-w-4xl w-full mx-auto space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Create New Project</h2>
            <p className="text-sm text-gray-500">Set up a new administrative project profile.</p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
            <div className="flex items-center space-x-2 px-6 py-4 border-b border-gray-100 bg-white">
              <PlusCircle className="w-5 h-5 text-blue-600" />
              <h3 className="font-semibold text-gray-900 text-sm">Project Information ({adminCity} Complex)</h3>
            </div>

            <form className="p-6 space-y-6" onSubmit={handleFormSubmit}>
              {/* IMAGE UPLOAD */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Project Image</label>
                <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                <div onClick={() => fileInputRef.current.click()} className="border-2 border-dashed border-gray-200 rounded-xl p-8 flex flex-col items-center justify-center bg-gray-50/50 hover:bg-gray-50 transition-colors cursor-pointer group min-h-[160px] relative overflow-hidden">
                  {imagePreview ? (
                    <div className="absolute inset-0 w-full h-full">
                      <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <>
                      <UploadCloud className="w-8 h-8 text-gray-400 group-hover:text-gray-600 mb-2 transition-colors" />
                      <p className="text-sm font-medium text-gray-700">Click to upload image</p>
                    </>
                  )}
                </div>
              </div>

              {/* Project Name */}
              <div>
                <label className="block text-xs font-bold text-gray-800 mb-2">Project Name</label>
                <input type="text" value={projectName} onChange={(e)=>setProjectName(e.target.value)} placeholder="e.g. Skyline Urban Development" className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm" />
              </div>

              {/* Location & City Row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-xs font-bold text-gray-800 mb-2">Location / Address</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none"><MapPin className="w-4 h-4 text-gray-400" /></span>
                    <input type="text" value={location} onChange={(e)=>setLocation(e.target.value)} placeholder="Enter street address" className="w-full border border-gray-300 rounded-lg pl-9 pr-4 py-2.5 text-sm" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2">City (Locked)</label>
                  <input type="text" value={adminCity} disabled className="w-full border border-gray-200 bg-gray-100 rounded-lg px-4 py-2.5 text-sm text-gray-500 font-semibold cursor-not-allowed" />
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2">Start Date</label>
                  <input type="date" value={startDate} onChange={(e)=>setStartDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-500" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2">End Date</label>
                  <input type="date" value={endDate} onChange={(e)=>setEndDate(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-500" />
                </div>
              </div>

              {/* Status & Budget */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2">Current Status</label>
                  <div className="relative">
                    <select value={status} onChange={(e)=>setStatus(e.target.value)} className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm bg-white appearance-none">
                      <option>Ongoing</option>
                      <option>Completed</option>
                      <option>At Risk</option>
                      <option>Delayed</option>
                    </select>
                    <span className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500"><ChevronDown className="w-4 h-4" /></span>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-800 mb-2">Project Budget</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-gray-500">₹</span>
                    <input type="text" value={budget} onChange={(e)=>setBudget(e.target.value)} placeholder="0.00" className="w-full border border-gray-300 rounded-lg pl-8 pr-4 py-2.5 text-sm" />
                  </div>
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-800">Initial Progress (%)</label>
                  <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{progress}%</span>
                </div>
                <input type="range" min="0" max="100" value={progress} onChange={(e) => setProgress(e.target.value)} className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none accent-blue-600" />
              </div>

              <div className="bg-gray-50/70 border-t border-gray-100 -mx-6 -mb-6 px-6 py-4 flex items-center justify-end space-x-3">
                <button type="button" className="border border-gray-300 bg-white px-5 py-2 rounded-lg text-sm text-gray-700">Cancel</button>
                <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg text-sm font-semibold shadow-sm">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}