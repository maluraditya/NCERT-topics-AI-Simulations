import React, { useState } from 'react';
import { Navbar } from './Navbar';
import { NCERTData } from '../types';
import { Info, ArrowLeft, RefreshCw, ChevronRight, ChevronDown } from 'lucide-react';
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
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-1 pt-16 flex h-[calc(100vh-4rem)] overflow-hidden relative">
        {/* Main Canvas Area */}
        <div className="flex-1 relative bg-gradient-to-b from-slate-800 to-slate-900">
          <div className="absolute top-4 left-4 z-10 flex space-x-3">
            <Link to="/" className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/10 text-white">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            {onReset && (
              <button onClick={onReset} className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-all border border-white/10 text-white" title="Reset Simulation">
                <RefreshCw className="w-5 h-5" />
              </button>
            )}
          </div>
          
          <div className="w-full h-full">
            {children}
          </div>

          {/* Floating Controls for Mobile/Tablet bottom access or Desktop bottom overlay */}
          <div className="absolute bottom-6 left-6 right-6 md:right-96 p-4 bg-slate-900/80 backdrop-blur-md border border-white/10 rounded-xl shadow-2xl">
            <h3 className="text-sm font-semibold text-blue-400 mb-3 uppercase tracking-wider">Simulation Controls</h3>
            {controls}
          </div>
        </div>

        {/* Educational Sidebar */}
        <div 
          className={`bg-slate-900 border-l border-slate-700 transition-all duration-300 ease-in-out flex flex-col absolute md:relative right-0 h-full z-20 shadow-2xl ${isSidebarOpen ? 'w-full md:w-96 translate-x-0' : 'w-96 translate-x-full md:translate-x-0 md:w-0 md:overflow-hidden'}`}
        >
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="absolute -left-10 top-4 bg-slate-800 p-2 rounded-l-lg border-y border-l border-slate-700 text-blue-400 md:hidden"
          >
             {isSidebarOpen ? <ChevronRight /> : <ChevronDown className="rotate-90"/>}
          </button>

          <div className="p-6 overflow-y-auto flex-1">
            <div className="flex items-center space-x-2 mb-6">
              <Info className="text-blue-500 w-5 h-5" />
              <h2 className="text-lg font-bold text-white">NCERT Reference</h2>
            </div>

            <div className="space-y-6">
              <section>
                <h3 className="text-md font-semibold text-cyan-400 mb-2">{ncertData.title}</h3>
                <p className="text-slate-300 text-sm leading-relaxed">{ncertData.description}</p>
              </section>

              <div className="h-px bg-slate-700" />

              <section>
                <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wide">Key Definitions</h4>
                <ul className="space-y-3">
                  {ncertData.definitions.map((def, idx) => (
                    <li key={idx} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                      <span className="text-blue-400 font-medium block text-xs mb-1">{def.term}</span>
                      <span className="text-slate-300 text-sm">{def.definition}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {ncertData.formulas && (
                <section>
                  <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wide">Important Formulas</h4>
                  <div className="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
                     {ncertData.formulas.map((f, i) => (
                       <div key={i} className="font-mono text-sm text-blue-300 mb-2 last:mb-0">{f}</div>
                     ))}
                  </div>
                </section>
              )}

              {ncertData.laws && (
                 <section>
                  <h4 className="text-sm font-bold text-white mb-3 uppercase tracking-wide">Laws</h4>
                  <ul className="list-disc list-inside space-y-2">
                     {ncertData.laws.map((l, i) => (
                       <li key={i} className="text-sm text-slate-300">{l}</li>
                     ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};