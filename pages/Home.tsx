import React from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Atom, Microscope, Zap, ArrowRight } from 'lucide-react';

const SubjectCard: React.FC<{
  title: string;
  desc: string;
  icon: React.ReactNode;
  to: string;
  color: string;
  delay: number;
}> = ({ title, desc, icon, to, color, delay }) => (
  <Link 
    to={to}
    className="group relative bg-slate-800/40 backdrop-blur-sm border border-slate-700 hover:border-slate-500 rounded-2xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden"
    style={{ animation: `fadeInUp 0.8s ease-out ${delay}s forwards`, opacity: 0 }}
  >
    <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />
    
    <div className="relative z-10">
      <div className={`w-14 h-14 rounded-xl bg-slate-900/80 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-slate-700`}>
        {icon}
      </div>
      
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-slate-400 mb-6 text-sm leading-relaxed">{desc}</p>
      
      <div className="flex items-center text-blue-400 font-semibold text-sm group-hover:text-blue-300">
        Start Simulation <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  </Link>
);

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#0f172a] text-white selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[100px]" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-xs font-semibold tracking-wider uppercase animate-fade-in">
            NCERT Class 10 Curriculum
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 pb-2">
            Master Science through <br/> 
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">Interactive 3D</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Explore Physics, Chemistry, and Biology with university-grade visualizations. 
            Perform experiments, visualize concepts, and understand the 'Why' behind the 'What'.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
          <SubjectCard 
            title="Physics" 
            desc="Explore Light, Reflection, Refraction. Experiment with Lenses, Mirrors and Snell's Law in a virtual optical lab."
            icon={<Zap className="w-7 h-7 text-yellow-400" />}
            to="/physics"
            color="from-yellow-400/20 to-orange-500/20"
            delay={0.1}
          />
          <SubjectCard 
            title="Chemistry" 
            desc="Visualize chemical reactions at a molecular level. Balance equations and watch bonds break and form in 3D."
            icon={<Atom className="w-7 h-7 text-blue-400" />}
            to="/chemistry"
            color="from-blue-400/20 to-cyan-500/20"
            delay={0.2}
          />
          <SubjectCard 
            title="Biology" 
            desc="Dive into Heredity and Genetics. Simulate Mendel's experiments with interactive Punnett Squares and traits."
            icon={<Microscope className="w-7 h-7 text-green-400" />}
            to="/biology"
            color="from-green-400/20 to-emerald-500/20"
            delay={0.3}
          />
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in { animation: fadeInUp 1s ease-out forwards; }
      `}</style>
    </div>
  );
};