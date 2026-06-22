import React from 'react';
import { useProjects } from '../context/ProjectContext';
import { 
  Bell, Download, Plus, Folder, CheckCircle2, AlertCircle, FileText 
} from 'lucide-react';
import Sidebar from '../components/admin/Sidebar';
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const { projects } = useProjects();
  const navigate = useNavigate();

  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'Completed').length;
  const ongoingProjects = projects.filter(p => p.status === 'Ongoing' || p.status === 'At Risk' || p.status === 'Delayed').length;

  return (
    <div className="flex flex-col md:flex-row h-screen bg-gray-50 text-slate-800 font-sans">
      {/* Sidebar - Ab ye responsive toggle ke saath kaam karega */}
      <Sidebar />
      
      <main className="flex-1 flex flex-col overflow-y-auto">
        
        {/* Header - Mobile responsive */}
        <header className="bg-white border-b border-gray-200 h-auto p-4 flex flex-col md:flex-row items-center justify-between gap-4 sticky top-0 z-10">
          <div className="w-full md:w-96 relative">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
            </span>
            <input type="text" placeholder="Search projects..." className="w-full bg-gray-100 pl-10 pr-4 py-2 rounded-lg text-sm focus:outline-none focus:bg-white" />
          </div>
          
          <div className="flex items-center space-x-6 w-full md:w-auto justify-end">
            <button className="text-gray-500 hover:text-gray-700 relative">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 md:p-8 space-y-6 max-w-7xl w-full mx-auto">
          
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Admin Dashboard</h2>
              <p className="text-sm text-gray-500">Monitoring project lifecycle and health metrics.</p>
            </div>
            <div className="flex space-x-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none flex items-center justify-center space-x-2 border border-gray-300 bg-white px-4 py-2 rounded-lg text-sm font-medium">
                <Download className="w-4 h-4 text-gray-600" />
                <span>Export</span>
              </button>
              <button onClick={() => navigate('/add-project')} className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
                <Plus className="w-4 h-4" />
                <span>New Project</span>
              </button>
            </div>
          </div>

          {/* Metrics Cards - Mobile par 1 column, tab par 2, desktop par 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="p-2 bg-blue-50 text-blue-600 rounded-lg w-fit mb-4"><Folder className="w-6 h-6" /></div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Total Projects</p>
              <p className="text-4xl font-bold text-gray-900 mt-1">{totalProjects}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="p-2 bg-gray-100 text-gray-600 rounded-lg w-fit mb-4"><CheckCircle2 className="w-6 h-6" /></div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Completed</p>
              <p className="text-4xl font-bold text-gray-900 mt-1">{completedProjects}</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <div className="p-2 bg-red-50 text-red-500 rounded-lg w-fit mb-4"><AlertCircle className="w-6 h-6" /></div>
              <p className="text-xs font-bold text-gray-500 uppercase tracking-wider">Ongoing/Active</p>
              <p className="text-4xl font-bold text-gray-900 mt-1">{ongoingProjects}</p>
            </div>
          </div>

          {/* Quick Actions Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 h-[250px] flex items-center justify-center text-gray-400 text-sm">
              Analytics graph placeholder
            </div>
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-base font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button onClick={() => navigate('/add-project')} className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100"><Plus className="w-5 h-5 text-gray-700 mb-2"/><span className="text-xs font-medium text-gray-700">New Entry</span></button>
                <button className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100"><FileText className="w-5 h-5 text-gray-700 mb-2"/><span className="text-xs font-medium text-gray-700">Audit Log</span></button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}