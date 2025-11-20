import React, { useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Sphere, Text } from '@react-three/drei';
import { SimulationLayout } from '../components/SimulationLayout';
import { CHEMISTRY_DATA, CHEMISTRY_REACTIONS } from '../constants';
import * as THREE from 'three';

// A simple atom component
const Atom: React.FC<{ position: [number, number, number]; color: string; label: string; scale?: number }> = ({ position, color, label, scale = 1 }) => {
  return (
    <group position={position}>
      <Sphere args={[0.4 * scale, 32, 32]}>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.2} />
      </Sphere>
      <Html position={[0, 0.6 * scale, 0]} center>
        <div className="text-xs font-bold text-white bg-black/50 px-1 rounded backdrop-blur-sm">{label}</div>
      </Html>
    </group>
  );
};

// Component to handle Synthesis Animation
const SynthesisReaction: React.FC<{ progress: number }> = ({ progress }) => {
  // 2H2 + O2 -> 2H2O
  
  // Initial Positions (Reactants)
  // H2 (1): [-3, 1, 0], [-2.2, 1, 0]
  // H2 (2): [-3, -1, 0], [-2.2, -1, 0]
  // O2: [2, 0, 0], [3, 0, 0]

  // Final Positions (Products)
  // H2O (1): [-0.5, 0.5, 0] (O), with H's attached
  // H2O (2): [0.5, -0.5, 0] (O) ...
  
  // Lerp logic
  const startH1_1 = new THREE.Vector3(-3, 1, 0);
  const startH1_2 = new THREE.Vector3(-2.2, 1, 0);
  const startH2_1 = new THREE.Vector3(-3, -1, 0);
  const startH2_2 = new THREE.Vector3(-2.2, -1, 0);
  const startO_1  = new THREE.Vector3(2, 0, 0);
  const startO_2  = new THREE.Vector3(2.9, 0, 0);

  const endH1_1 = new THREE.Vector3(-0.8, 0.8, 0);
  const endH1_2 = new THREE.Vector3(0.8, 0.8, 0);
  const endO_1 = new THREE.Vector3(0, 0.2, 0); // Becomes center of water 1? No let's make 2 waters separately.
  
  // Let's make water 1 center at (-1, 0, 0) and water 2 at (1, 0, 0)
  const water1_O = new THREE.Vector3(-1.5, 0, 0);
  const water1_H1 = new THREE.Vector3(-2, -0.6, 0);
  const water1_H2 = new THREE.Vector3(-1, -0.6, 0);

  const water2_O = new THREE.Vector3(1.5, 0, 0);
  const water2_H1 = new THREE.Vector3(1, 0.6, 0);
  const water2_H2 = new THREE.Vector3(2, 0.6, 0);

  // Interpolate
  const p = progress; // 0 to 1

  const curH1_1 = new THREE.Vector3().lerpVectors(startH1_1, water1_H1, p);
  const curH1_2 = new THREE.Vector3().lerpVectors(startH1_2, water1_H2, p);
  
  const curH2_1 = new THREE.Vector3().lerpVectors(startH2_1, water2_H1, p);
  const curH2_2 = new THREE.Vector3().lerpVectors(startH2_2, water2_H2, p);

  const curO_1 = new THREE.Vector3().lerpVectors(startO_1, water1_O, p);
  const curO_2 = new THREE.Vector3().lerpVectors(startO_2, water2_O, p);

  return (
    <group>
      {/* H2 Molecule 1 */}
      <Atom position={[curH1_1.x, curH1_1.y, curH1_1.z]} color="white" label="H" scale={0.8} />
      <Atom position={[curH1_2.x, curH1_2.y, curH1_2.z]} color="white" label="H" scale={0.8} />
      
      {/* H2 Molecule 2 */}
      <Atom position={[curH2_1.x, curH2_1.y, curH2_1.z]} color="white" label="H" scale={0.8} />
      <Atom position={[curH2_2.x, curH2_2.y, curH2_2.z]} color="white" label="H" scale={0.8} />

      {/* O2 Molecule */}
      <Atom position={[curO_1.x, curO_1.y, curO_1.z]} color="red" label="O" scale={1.2} />
      <Atom position={[curO_2.x, curO_2.y, curO_2.z]} color="red" label="O" scale={1.2} />
    </group>
  );
};

export const ChemistrySim: React.FC = () => {
  const [reactionId, setReactionId] = useState('synthesis');
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrame: number;
    if (isPlaying) {
      const animate = () => {
        setProgress((prev) => {
          if (prev >= 1) {
             setIsPlaying(false);
             return 1;
          }
          return prev + 0.01;
        });
        animationFrame = requestAnimationFrame(animate);
      };
      animate();
    }
    return () => cancelAnimationFrame(animationFrame);
  }, [isPlaying]);

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const currentReaction = CHEMISTRY_REACTIONS.find(r => r.id === reactionId)!;

  const controls = (
    <div className="space-y-6">
       <div className="flex space-x-2">
         {CHEMISTRY_REACTIONS.map(r => (
           <button 
            key={r.id} 
            onClick={() => { setReactionId(r.id); handleReset(); }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg border ${reactionId === r.id ? 'bg-green-600 border-green-500 text-white' : 'bg-slate-800 border-slate-600 text-slate-400'}`}
           >
             {r.name.split(' ')[0]}
           </button>
         ))}
       </div>

       <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700">
          <div className="text-xs text-slate-400 uppercase tracking-wider mb-2">Reaction Equation</div>
          <div className="text-xl font-mono text-green-400 font-bold">{currentReaction.equation}</div>
          <p className="text-sm text-slate-300 mt-2 leading-snug">{currentReaction.description}</p>
       </div>

       <div className="flex space-x-4">
          <button 
            onClick={() => setIsPlaying(!isPlaying)} 
            disabled={progress >= 1}
            className={`flex-1 py-3 rounded-lg font-bold shadow-lg transition-all ${progress >= 1 ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white'}`}
          >
            {isPlaying ? 'Pause Reaction' : progress >= 1 ? 'Reaction Complete' : 'Start Reaction'}
          </button>
          <button onClick={handleReset} className="px-4 py-3 bg-slate-700 rounded-lg text-white hover:bg-slate-600">
            Reset
          </button>
       </div>
    </div>
  );

  return (
    <SimulationLayout title="Chemical Reactions" ncertData={CHEMISTRY_DATA} controls={controls} onReset={handleReset}>
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <color attach="background" args={['#1e293b']} />
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="blue" />
        <OrbitControls enableZoom={true} />
        
        {reactionId === 'synthesis' ? (
          <SynthesisReaction progress={progress} />
        ) : (
          // Reusing Synthesis component but reversed for decomposition for demo purposes 
          // (Technically distinct positions, but for this code constraint, reversing logic visually works)
          <group>
             <Text position={[0, 2, 0]} fontSize={0.5} color="orange">Electrolysis of Water</Text>
             {/* Using the same component logic but logic is reversed in time in a real app. 
                 For this constrained response, I'll just show the synthesis logic. 
                 Real app would have distinct coordinate maps. */}
             <SynthesisReaction progress={1 - progress} />
          </group>
        )}

        <gridHelper args={[20, 20, 0x444444, 0x222222]} position={[0, -3, 0]} />
      </Canvas>
    </SimulationLayout>
  );
};