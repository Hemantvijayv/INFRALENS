import React from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom'; // 💡 Navigation ke liye zaruri

const Footer = () => {
  return (
    <footer className="w-full bg-white dark:bg-slate-950 text-slate-600 dark:text-slate-400 py-16 px-6 md:px-16 font-sans text-sm border-t border-slate-100 dark:border-slate-900 shadow-[0_-10px_40px_rgba(0,0,0,0.11)] relative z-20 transition-colors duration-300">
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-slate-200/70 dark:border-slate-800 pb-12">
        
        {/* Brand Column */}
        <div className="space-y-5">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-900 dark:bg-blue-800 p-2.5 rounded-xl text-white flex items-center justify-center">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 12h3v8h6v-6h2v6h6v-8h3L12 2z" />
              </svg>
            </div>
            <span className="text-slate-900 dark:text-white font-black text-xl tracking-tight">
              InfraLens
            </span>
          </div>
          
          {/* Detailed Project Description */}
          <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-xs font-medium max-w-sm">
            InfraLens is a real-time infrastructure monitoring dashboard designed for city administration. 
            We bridge the gap between urban development planning and ground-level execution. 
            Track live project progress, manage budget allocations, and ensure timely civic delivery 
            with our data-driven accountability platform.
          </p>
          
          <div className="flex space-x-2.5 pt-2">
            {/* Social Icons remain same... */}
          </div>
        </div>

        {/* Quick Links with React Router */}
        <div className="space-y-4 md:pl-16">
          <h3 className="text-xs font-extrabold tracking-widest text-slate-900 dark:text-slate-200 uppercase font-mono">
            Navigation
          </h3>
          <ul className="space-y-2.5 font-semibold text-slate-500 dark:text-slate-400">
            <li><Link to="/" className="hover:text-blue-900 dark:hover:text-white text-sm transition-colors">Home Dashboard</Link></li>
            <li><Link to="/projects" className="hover:text-blue-900 dark:hover:text-white text-sm transition-colors">Infrastructure Projects</Link></li>
            <li><Link to="/user-alerts" className="hover:text-blue-900 dark:hover:text-white text-sm transition-colors">Live City Alerts</Link></li>
          </ul>
        </div>

        {/* Contact Support */}
        <div className="space-y-4 md:pl-8">
          <h3 className="text-xs font-extrabold tracking-widest text-slate-900 dark:text-slate-200 uppercase font-mono">
            Contact Support
          </h3>
          <ul className="space-y-4 text-xs font-semibold text-slate-600 dark:text-slate-400">
            <li className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60"><Phone size={14} /></div>
              <span>+91 141 555 0192</span>
            </li>
            <li className="flex items-center space-x-3">
              <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/60"><Mail size={14} /></div>
              <a href="mailto:support@infralens.gov.in" className="hover:text-blue-900 dark:hover:text-white transition-colors">support@infralens.gov.in</a>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 font-medium">
        <div>© 2026 InfraLens Portal. Empowering Urban Governance.</div>
        <div className="flex space-x-6 mt-4 md:mt-0 font-bold">
          <span className="cursor-pointer hover:text-blue-900">Privacy Policy</span>
          <span className="cursor-pointer hover:text-blue-900">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;