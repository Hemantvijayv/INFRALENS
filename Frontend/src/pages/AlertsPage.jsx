import React, { useState } from 'react';
import { useProjects } from '../context/ProjectContext';
import { Plus, Search, Megaphone, AlertTriangle, Info, Trash2, X } from 'lucide-react';
import Sidebar from '../components/admin/Sidebar';

export default function AlertsPage() {
  const { projects, alerts, addAlert, deleteAlert } = useProjects();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('Info');
  const [selectedProject, setSelectedProject] = useState('');

  const handleCreateAlert = async (e) => {
    e.preventDefault();
    if (!title || !description || !selectedProject) return alert("Please fill all fields!");

    await addAlert({ title, description, type, project: selectedProject });
    setTitle(''); setDescription(''); setType('Info'); setSelectedProject('');
    setIsModalOpen(false);
  };

  const getAlertStyle = (type) => {
    switch (type) {
      case 'Critical': return { bg: 'bg-red-50 border-red-100', icon: <AlertTriangle className="w-5 h-5 text-red-600" /> };
      case 'Warning': return { bg: 'bg-amber-50 border-amber-100', icon: <AlertTriangle className="w-5 h-5 text-amber-600" /> };
      default: return { bg: 'bg-blue-50 border-blue-100', icon: <Info className="w-5 h-5 text-blue-600" /> };
    }
  };

  return (
    // 💡 Wrapper: flex-col for mobile, md:flex-row for desktop
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 text-slate-800 font-sans">
      <Sidebar />

      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Header Responsive */}
        <header className="bg-white border-b border-gray-200 p-4 flex items-center justify-between sticky top-0 z-10">
          <div className="w-full md:w-96 relative">
            <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            <input type="text" placeholder="Search alerts..." className="w-full bg-gray-100 pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none" />
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 md:p-8 max-w-5xl w-full mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900">System Alerts</h2>
              <p className="text-xs md:text-sm text-gray-500">Broadcast updates to the city infrastructure team.</p>
            </div>
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Create Alert</span>
            </button>
          </div>

          {/* ALERTS LIST */}
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <div className="bg-white border border-gray-200 rounded-xl p-8 text-center text-gray-400">
                <Megaphone className="w-10 h-10 mx-auto mb-3 text-gray-300" />
                <p className="text-sm">No active alerts.</p>
              </div>
            ) : (
              alerts.map((item) => {
                const style = getAlertStyle(item.type);
                return (
                  <div key={item._id} className={`border rounded-xl p-4 flex items-start justify-between gap-4 ${style.bg}`}>
                    <div className="flex gap-3">
                      <div className="p-2 bg-white rounded-lg shadow-sm self-start shrink-0">
                        {style.icon}
                      </div>
                      <div className="overflow-hidden">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-gray-900 text-sm">{item.title}</span>
                          <span className="text-[9px] font-bold uppercase px-2 py-0.5 bg-white/80 rounded border text-gray-500">
                            {item.project}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-gray-700 mt-1 break-words">{item.description}</p>
                      </div>
                    </div>
                    <button onClick={() => deleteAlert(item._id)} className="p-2 text-gray-400 hover:text-red-600 shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* MODAL (Responsive fix: w-full with max-w) */}
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <div className="bg-white w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
              <div className="flex items-center justify-between px-6 py-4 bg-gray-50 border-b">
                <h3 className="font-bold text-sm text-gray-900">Create New Alert</h3>
                <button onClick={() => setIsModalOpen(false)}><X className="w-4 h-4 text-gray-500" /></button>
              </div>

              <form onSubmit={handleCreateAlert} className="p-5 space-y-4">
                <select value={selectedProject} onChange={(e) => setSelectedProject(e.target.value)} className="w-full border rounded-lg px-3 py-2 text-sm">
                  <option value="">-- Select Project --</option>
                  {projects.map(p => <option key={p._id} value={p.projectName}>{p.projectName}</option>)}
                </select>

                <div className="grid grid-cols-3 gap-2">
                  {['Info', 'Warning', 'Critical'].map((prio) => (
                    <button type="button" key={prio} onClick={() => setType(prio)} className={`py-1.5 text-[11px] font-bold rounded-lg border ${type === prio ? 'bg-slate-900 text-white' : 'bg-white'}`}>
                      {prio}
                    </button>
                  ))}
                </div>

                <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Alert Title" className="w-full border rounded-lg px-3 py-2 text-sm" />
                <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description..." className="w-full border rounded-lg px-3 py-2 text-sm"></textarea>

                <button type="submit" className="w-full bg-red-600 text-white py-2.5 rounded-lg text-sm font-bold">Broadcast Alert</button>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}