import React, { Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Atom, Microscope, Zap, ArrowRight, Play, CheckCircle, Globe, Layers, Activity } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, PerspectiveCamera, Environment } from '@react-three/drei';
import * as THREE from 'three';

// --- 3D Background Components ---

const FloatingShape = ({ position, color, speed, factor }: { position: [number, number, number], color: string, speed: number, factor: number }) => {
  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={1} floatingRange={[-0.5, 0.5]}>
      <mesh position={position}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial 
          color={color} 
          envMapIntensity={1} 
          clearcoat={1} 
          clearcoatRoughness={0.1} 
          metalness={0.5} 
          distort={factor} 
          speed={2} 
        />
      </mesh>
    </Float>
  );
};

const RotatingTorus = () => {
  const meshRef = React.useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={1.5} floatIntensity={1}>
      <mesh ref={meshRef} position={[5, 2, -10]} scale={[2, 2, 2]}>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshStandardMaterial color="#8b5cf6" wireframe opacity={0.3} transparent />
      </mesh>
    </Float>
  );
};

const AnimatedBackground = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 20]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} color="#3b82f6" intensity={2} />
        <pointLight position={[-10, -10, -10]} color="#8b5cf6" intensity={2} />
        
        {/* Deep Space Background */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {/* Floating Hero Objects */}
        <group position={[0, 0, -5]}>
          <FloatingShape position={[-6, 2, -2]} color="#3b82f6" speed={2} factor={0.6} />
          <FloatingShape position={[6, -2, -2]} color="#8b5cf6" speed={1.5} factor={0.5} />
          <FloatingShape position={[0, 4, -8]} color="#06b6d4" speed={1} factor={0.4} />
          <RotatingTorus />
        </group>

        {/* Subtle Fog for Depth */}
        <fog attach="fog" args={['#0f172a', 10, 50]} />
      </Canvas>
    </div>
  );
};

// --- Main Components ---

const HeroSection = () => (
  <div className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-20">
    {/* 3D Background Layer */}
    <AnimatedBackground />

    {/* Overlay Gradient for text readability */}
    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/0 via-slate-900/60 to-slate-950 z-0 pointer-events-none"></div>

    <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
      <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md animate-fade-in shadow-lg shadow-blue-500/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
        </span>
        <span className="text-sm font-medium text-blue-100">NCERT Compliant Curriculum V2.0</span>
      </div>
      
      <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight text-white mb-8 leading-tight drop-shadow-2xl">
        Experience Science <br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 filter drop-shadow-lg">
          In a New Dimension
        </span>
      </h1>
      
      <p className="text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed font-light drop-shadow-md">
        EduSim brings university-grade laboratories to your screen. Immerse yourself in high-fidelity, futuristic simulations designed for the next generation of visionaries.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <button className="w-full sm:w-auto px-10 py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold text-lg transition-all shadow-[0_0_40px_-10px_rgba(37,99,235,0.5)] hover:shadow-[0_0_60px_-10px_rgba(37,99,235,0.6)] flex items-center justify-center group border border-blue-400/20">
          Start Exploring <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"/>
        </button>
        <button className="w-full sm:w-auto px-10 py-5 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-bold text-lg transition-all flex items-center justify-center backdrop-blur-md shadow-lg">
          <Play className="mr-3 w-5 h-5 fill-white"/> Watch Demo
        </button>
      </div>
    </div>
    
    {/* Scroll Indicator */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30 animate-bounce z-10">
      <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
        <div className="w-1 h-1 bg-white rounded-full"></div>
      </div>
    </div>
  </div>
);

const FeatureCard: React.FC<{ 
  title: string; 
  description: string; 
  image: string; 
  icon: React.ReactNode; 
  to: string; 
  accent: string;
}> = ({ title, description, image, icon, to, accent }) => (
  <Link to={to} className="group relative h-[450px] rounded-[2rem] overflow-hidden border border-white/10 shadow-2xl transition-all duration-500 hover:-translate-y-3 hover:shadow-blue-500/20">
    {/* Background Image */}
    <div className="absolute inset-0">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent opacity-80 group-hover:opacity-70 transition-opacity"></div>
    </div>

    {/* Hover Glow Effect */}
    <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br ${accent}`}></div>

    {/* Content */}
    <div className="absolute inset-0 p-10 flex flex-col justify-end">
      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accent} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
        {icon}
      </div>
      <h3 className="text-3xl font-display font-bold text-white mb-4 group-hover:text-blue-200 transition-colors">{title}</h3>
      <p className="text-slate-300 mb-8 leading-relaxed group-hover:text-white transition-colors">{description}</p>
      
      <div className="flex items-center text-sm font-bold text-white uppercase tracking-wider opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 delay-100">
        Launch Simulation <ArrowRight className="ml-2 w-4 h-4" />
      </div>
    </div>
  </Link>
);

const TrustBadge = ({ text }: { text: string }) => (
  <div className="flex items-center space-x-2 text-slate-400 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700 hover:border-slate-600 transition-colors backdrop-blur-sm">
    <CheckCircle className="w-4 h-4 text-blue-500" />
    <span className="text-sm font-medium">{text}</span>
  </div>
);

export const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans selection:bg-blue-500/30">
      <Navbar />
      
      <HeroSection />

      {/* Simulations Grid */}
      <section className="py-32 relative z-10">
        <div className="absolute inset-0 bg-slate-950 z-0"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
             <div className="animate-on-scroll">
               <div className="text-blue-500 font-bold tracking-widest uppercase mb-2 text-sm">Explore the Hub</div>
               <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">Interactive Modules</h2>
               <p className="text-slate-400 max-w-xl text-lg">Select a discipline to launch a virtual environment. All simulations are powered by our proprietary physics engine.</p>
             </div>
             <div className="hidden md:flex gap-3 mt-4 md:mt-0">
                <TrustBadge text="Class 10 NCERT" />
                <TrustBadge text="WebGL 2.0" />
                <TrustBadge text="AI Powered" />
             </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard 
              title="Optics & Light" 
              description="Master reflection and refraction with dynamic ray tracing. Experiment with lenses and mirrors in real-time."
              image="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800"
              icon={<Zap className="text-white w-7 h-7" />}
              to="/physics"
              accent="from-amber-400 to-orange-600"
            />
            <FeatureCard 
              title="Chemical Reactions" 
              description="Visualize molecular bonds breaking and forming. Balance equations in an immersive 3D laboratory."
              image="https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800"
              icon={<Atom className="text-white w-7 h-7" />}
              to="/chemistry"
              accent="from-blue-400 to-violet-600"
            />
            <FeatureCard 
              title="Genetics & Heredity" 
              description="Explore the building blocks of life. Conduct virtual breeding experiments to understand Mendelian inheritance."
              image="https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?auto=format&fit=crop&q=80&w=800"
              icon={<Microscope className="text-white w-7 h-7" />}
              to="/biology"
              accent="from-emerald-400 to-teal-600"
            />
          </div>
        </div>
      </section>

      {/* Features / Trust */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
         {/* Abstract BG elements */}
         <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
         
         <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
            <h2 className="text-3xl font-display font-bold mb-16">Why Top Institutions Choose EduSim</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
               <div className="flex flex-col items-center p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mb-6 text-blue-400 shadow-[0_0_20px_-5px_rgba(59,130,246,0.5)]">
                     <Globe className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Accessible Anywhere</h3>
                  <p className="text-slate-400 leading-relaxed">No heavy installations. Run complex simulations directly in your browser on any device.</p>
               </div>
               <div className="flex flex-col items-center p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-16 h-16 bg-violet-500/20 rounded-2xl flex items-center justify-center mb-6 text-violet-400 shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)]">
                     <Layers className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Curriculum Aligned</h3>
                  <p className="text-slate-400 leading-relaxed">Built specifically for the NCERT framework, ensuring relevance for exams and standardized testing.</p>
               </div>
               <div className="flex flex-col items-center p-8 rounded-3xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="w-16 h-16 bg-emerald-500/20 rounded-2xl flex items-center justify-center mb-6 text-emerald-400 shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)]">
                     <Activity className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">Real-time Feedback</h3>
                  <p className="text-slate-400 leading-relaxed">Instant visual response to variable changes helps solidify abstract concepts.</p>
               </div>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
           <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-2">
                 <Link to="/" className="flex items-center space-x-2 mb-6 group">
                    <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-blue-600 to-violet-600 rounded-xl shadow-lg group-hover:shadow-blue-500/20 transition-all">
                       <Atom className="text-white w-6 h-6" />
                    </div>
                    <span className="font-display font-bold text-2xl text-white">EduSim</span>
                 </Link>
                 <p className="text-slate-400 max-w-sm leading-relaxed">
                    Pioneering the future of digital education. We believe that interactive learning is the key to unlocking student potential in STEM fields.
                 </p>
              </div>
              <div>
                 <h4 className="font-bold text-white mb-6">Platform</h4>
                 <ul className="space-y-4 text-sm text-slate-400">
                    <li><a href="#" className="hover:text-white transition-colors">Simulations</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">For Schools</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                 </ul>
              </div>
              <div>
                 <h4 className="font-bold text-white mb-6">Company</h4>
                 <ul className="space-y-4 text-sm text-slate-400">
                    <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                 </ul>
              </div>
           </div>
           <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
              <div>© 2025 EduSim Inc. All rights reserved.</div>
              <div className="flex space-x-6 mt-4 md:mt-0">
                 <a href="#" className="hover:text-white">Privacy Policy</a>
                 <a href="#" className="hover:text-white">Terms of Service</a>
              </div>
           </div>
        </div>
      </footer>
    </div>
  );
};
