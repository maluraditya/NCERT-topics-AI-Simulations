import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Atom, BookOpen, Home } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className="w-full h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-700 flex items-center justify-between px-6 fixed top-0 z-50">
      <div className="flex items-center space-x-2">
        <div className="p-2 bg-blue-600 rounded-lg">
          <Atom className="text-white w-6 h-6" />
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
          EduSim Hub
        </span>
      </div>

      <div className="flex space-x-6">
        <Link 
          to="/" 
          className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${location.pathname === '/' ? 'bg-slate-800 text-blue-400' : 'text-slate-300 hover:text-white'}`}
        >
          <Home className="w-4 h-4" />
          <span>Hub</span>
        </Link>
        {location.pathname !== '/' && (
           <div className="flex items-center px-3 py-2 text-slate-400 bg-slate-800/50 rounded-md border border-slate-700">
              <BookOpen className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium">Simulation Mode</span>
           </div>
        )}
      </div>
    </nav>
  );
};