import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { NCERTData } from '../types';
import { Info, ArrowLeft, RefreshCw, ChevronRight, ChevronDown, Settings2, BookOpen, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SimulationLayoutProps {
  children: React.ReactNode;
  title: string;
  ncertData: NCERTData;
  controls: React.ReactNode;
  onReset?: () => void;
}

export const SimulationLayout: React.FC<SimulationLayoutProps> = ({ 
  children, 
  title, 
  ncertData, 
  controls, 
  onReset 
}) => {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [isControlsOpen, setControlsOpen] = useState(true);

  return (
    <div className="h-screen w-screen bg-slate-950 text-white flex flex-col overflow-hidden font-sans">
      <Navbar />
      
      {/* Main Content Area - Immersive */}
      <main className="flex-1 relative flex">
        
        {/* 3D Canvas Container */}
        <div className="absolute inset-0 z-0">
           {children}
        </div>

        {/* Overlay UI Layer */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6 pt-24 md:p-8 md:pt-28">
          
          {/* Top Bar: Title & Status */}
          <div className="flex justify-between items-start pointer-events-auto">
            <div className="bg-slate-900/80 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl max-w-md">
               <div className="flex items-center space-x-2 mb-1">
                 <span className={`w-2 h-2 rounded-full bg-${ncertData.accentColor}-500 animate-pulse`}></span>
                 <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Active Simulation</span>
               </div>
               <h1 className="text-2xl md:text-3xl font-display font-bold text-white">{title}</h1>
               <p className="text-sm text-slate-400 mt-1 line-clamp-2 hidden md:block">{ncertData.description}</p>
            </div>

            <div className="flex space-x-3">
              {onReset && (
                <button onClick={onReset} className="p-3 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-full hover:bg-white/10 transition-all text-white group" title="Reset">
                  <RefreshCw className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
                </button>
              )}
              <button onClick={() => setSidebarOpen(true)} className="p-3 bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30 rounded-full text-white transition-all flex items-center space-x-2">
                <BookOpen className="w-5 h-5" />
                <span className="hidden md:inline font-semibold text-sm">Concept Guide</span>
              </button>
            </div>
          </div>

          {/* Bottom Bar: Controls */}
          <div className="flex items-end justify-center pointer-events-auto w-full max-w-4xl mx-auto">
             <div className={`transition-all duration-500 ease-out bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden shadow-2xl w-full ${isControlsOpen ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 h-0'}`}>
                <div className="p-6">
                   <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
                      <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center">
                        <Settings2 className="w-4 h-4 mr-2 text-blue-400" /> 
                        Control Panel
                      </h3>
                      <button onClick={() => setControlsOpen(false)} className="text-slate-500 hover:text-white md:hidden"><ChevronDown/></button>
                   </div>
                   {controls}
                </div>
             </div>
             {!isControlsOpen && (
               <button onClick={() => setControlsOpen(true)} className="absolute bottom-6 bg-slate-900/90 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-slate-800 transition-all">
                 Show Controls
               </button>
             )}
          </div>
        </div>

        {/* Sidebar Overlay (Slide Over) */}
        <div 
          className={`absolute inset-y-0 right-0 z-50 w-full md:w-[450px] bg-slate-900/95 backdrop-blur-2xl border-l border-white/10 shadow-2xl transform transition-transform duration-300 ease-in-out ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}
        >
          <div className="h-full flex flex-col">
             <div className="p-6 border-b border-white/10 flex justify-between items-center bg-slate-900">
                <h2 className="text-xl font-display font-bold text-white flex items-center">
                  <Info className="w-5 h-5 mr-3 text-blue-500" />
                  Learning Module
                </h2>
                <button onClick={() => setSidebarOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                   <ChevronRight className="w-6 h-6 text-slate-400" />
                </button>
             </div>

             <div className="flex-1 overflow-y-auto p-8 space-y-8">
                <section>
                  <div className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2">Overview</div>
                  <p className="text-slate-300 leading-relaxed text-lg">{ncertData.description}</p>
                </section>

                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white">Core Concepts</h3>
                  <div className="grid gap-4">
                    {ncertData.definitions.map((def, idx) => (
                      <div key={idx} className="bg-white/5 p-5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                        <span className="text-blue-300 font-bold block text-sm mb-2">{def.term}</span>
                        <span className="text-slate-400 text-sm leading-relaxed">{def.definition}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {ncertData.formulas && (
                  <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-2xl border border-white/10">
                    <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-4">Key Formulas</h3>
                    <div className="space-y-3 font-mono text-sm text-emerald-400">
                       {ncertData.formulas.map((f, i) => <div key={i} className="pb-2 border-b border-white/5 last:border-0 last:pb-0">{f}</div>)}
                    </div>
                  </div>
                )}
             </div>
             
             <div className="p-6 border-t border-white/10 bg-slate-900">
               <button onClick={() => setSidebarOpen(false)} className="w-full py-3 bg-white text-slate-900 font-bold rounded-xl hover:bg-blue-50 transition-colors">
                 Return to Simulation
               </button>
             </div>
          </div>
        </div>

      </main>
    </div>
  );
};