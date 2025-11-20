import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Atom, BookOpen, Zap, Menu, X, ChevronRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled || !isHome 
          ? 'bg-slate-900/80 backdrop-blur-xl border-slate-800 py-3' 
          : 'bg-transparent border-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl shadow-lg group-hover:shadow-blue-500/20 transition-all">
            <Atom className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-xl tracking-tight text-white">EduSim</span>
            <span className="text-[10px] uppercase tracking-widest text-blue-400 font-semibold">Future Lab</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Platform</Link>
          <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Curriculum</Link>
          <Link to="/" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Schools</Link>
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center space-x-4">
           {!isHome && (
             <Link to="/" className="text-sm font-medium text-slate-400 hover:text-white transition-colors">Exit Simulation</Link>
           )}
           <button className="px-5 py-2 bg-white text-slate-900 rounded-full font-bold text-sm hover:bg-blue-50 transition-colors flex items-center">
             {isHome ? 'Get Started' : 'View Guide'} 
             <ChevronRight className="w-4 h-4 ml-1" />
           </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900 border-b border-slate-800 p-6 flex flex-col space-y-4 shadow-2xl">
          <Link to="/" className="text-slate-300 font-medium">Platform</Link>
          <Link to="/physics" className="text-slate-300 font-medium">Physics Lab</Link>
          <Link to="/chemistry" className="text-slate-300 font-medium">Chemistry Lab</Link>
          <Link to="/biology" className="text-slate-300 font-medium">Biology Lab</Link>
          <button className="w-full py-3 bg-blue-600 text-white rounded-lg font-bold">Get Started</button>
        </div>
      )}
    </nav>
  );
};