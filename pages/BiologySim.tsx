import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Text, Float, Stars, Sparkles } from '@react-three/drei';
import { SimulationLayout } from '../components/SimulationLayout';
import { BIOLOGY_DATA, PEA_GENOTYPES } from '../constants';
import { Genotype } from '../types';

// Simple plant visualizer
const PeaPlant: React.FC<{ position: [number, number, number]; genotype: Genotype }> = ({ position, genotype }) => {
  const isTall = genotype.alleles.includes('T');
  const height = isTall ? 3 : 1.2;
  const color = isTall ? '#4ade80' : '#a3e635'; // Green vs Yellow-green

  return (
    <group position={position}>
      {/* Stem */}
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.1, 0.15, height, 8]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Leaves */}
      <mesh position={[0.2, height * 0.8, 0]} rotation={[0, 0, -0.5]}>
        <sphereGeometry args={[0.3, 16, 16]} scale={[2, 0.5, 1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-0.2, height * 0.6, 0]} rotation={[0, 0, 0.5]}>
        <sphereGeometry args={[0.3, 16, 16]} scale={[2, 0.5, 1]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Label */}
      <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
        <Text position={[0, height + 0.5, 0]} fontSize={0.4} color="white" outlineWidth={0.02} outlineColor="#000">
          {genotype.alleles}
        </Text>
      </Float>
    </group>
  );
};

export const BiologySim: React.FC = () => {
  const [parent1, setParent1] = useState<Genotype>(PEA_GENOTYPES[1]); // Tt
  const [parent2, setParent2] = useState<Genotype>(PEA_GENOTYPES[1]); // Tt

  const offspring = useMemo(() => {
    const p1Alleles = parent1.alleles.split('');
    const p2Alleles = parent2.alleles.split('');
    const results: string[] = [];
    
    // Punnett Square Logic
    p1Alleles.forEach(a1 => {
      p2Alleles.forEach(a2 => {
        // Sort so Tt is always Tt, not tT
        const gene = [a1, a2].sort().join('');
        const sortedGene = (a1 === 'T' || a2 === 'T') ? (a1===a2 ? a1+a2 : 'Tt') : 'tt';
        results.push(sortedGene);
      });
    });
    return results;
  }, [parent1, parent2]);

  const stats = useMemo(() => {
    const tall = offspring.filter(g => g.includes('T')).length;
    const short = offspring.filter(g => !g.includes('T')).length;
    return { tall, short, ratio: `${tall}:${short}` };
  }, [offspring]);

  const controls = (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-blue-400 uppercase mb-2">Parent 1</label>
          <select 
            className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm outline-none focus:border-blue-500"
            value={parent1.alleles}
            onChange={(e) => setParent1(PEA_GENOTYPES.find(g => g.alleles === e.target.value)!)}
          >
            {PEA_GENOTYPES.map(g => <option key={g.alleles} value={g.alleles}>{g.alleles} ({g.label})</option>)}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-pink-400 uppercase mb-2">Parent 2</label>
          <select 
            className="w-full bg-slate-800 border border-slate-600 rounded-lg p-2 text-sm outline-none focus:border-pink-500"
            value={parent2.alleles}
            onChange={(e) => setParent2(PEA_GENOTYPES.find(g => g.alleles === e.target.value)!)}
          >
             {PEA_GENOTYPES.map(g => <option key={g.alleles} value={g.alleles}>{g.alleles} ({g.label})</option>)}
          </select>
        </div>
      </div>

      <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4">
        <h4 className="text-sm font-bold text-white mb-3 border-b border-slate-600 pb-2">Phenotype Probability</h4>
        <div className="flex justify-between items-center mb-2">
          <span className="text-green-400 font-medium">Tall Plants</span>
          <span className="font-mono font-bold">{(stats.tall/4)*100}%</span>
        </div>
        <div className="w-full bg-slate-700 h-2 rounded-full mb-4">
          <div className="bg-green-500 h-2 rounded-full transition-all duration-500" style={{ width: `${(stats.tall/4)*100}%` }} />
        </div>

        <div className="flex justify-between items-center mb-2">
          <span className="text-lime-200 font-medium">Short Plants</span>
          <span className="font-mono font-bold">{(stats.short/4)*100}%</span>
        </div>
        <div className="w-full bg-slate-700 h-2 rounded-full">
           <div className="bg-lime-200 h-2 rounded-full transition-all duration-500" style={{ width: `${(stats.short/4)*100}%` }} />
        </div>
      </div>
    </div>
  );

  return (
    <SimulationLayout title="Mendelian Genetics" ncertData={BIOLOGY_DATA} controls={controls}>
      <Canvas camera={{ position: [0, 5, 12], fov: 50 }}>
        <color attach="background" args={['#020617']} />
        
        {/* Background FX */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Sparkles count={30} scale={15} size={3} speed={0.2} opacity={0.3} color="#4ade80" />

        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 5]} intensity={1} castShadow />
        <OrbitControls minPolarAngle={0} maxPolarAngle={Math.PI / 2.5} />

        {/* Ground */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>

        {/* Parents */}
        <group position={[-4, 0, -2]}>
           <Text position={[0, 4, 0]} fontSize={0.5} color="#60a5fa">Parent 1</Text>
           <PeaPlant position={[0, 0, 0]} genotype={parent1} />
        </group>

        <group position={[4, 0, -2]}>
           <Text position={[0, 4, 0]} fontSize={0.5} color="#f472b6">Parent 2</Text>
           <PeaPlant position={[0, 0, 0]} genotype={parent2} />
        </group>

        {/* Offspring Grid (Punnett Square Visualization in 3D) */}
        <group position={[0, 0, 3]}>
           <Text position={[0, 0, -3]} rotation={[-Math.PI/2, 0, 0]} fontSize={0.5} color="white">F1 Generation (Offspring)</Text>
           
           {/* Grid lines */}
           <mesh rotation={[-Math.PI/2, 0, 0]} position={[0, 0.01, 0]}>
              <planeGeometry args={[6, 6]} />
              <meshBasicMaterial color="#1e293b" wireframe />
           </mesh>

           {/* 4 quadrants */}
           <PeaPlant position={[-1.5, 0, -1.5]} genotype={{ alleles: offspring[0], label: '' }} />
           <PeaPlant position={[1.5, 0, -1.5]} genotype={{ alleles: offspring[1], label: '' }} />
           <PeaPlant position={[-1.5, 0, 1.5]} genotype={{ alleles: offspring[2], label: '' }} />
           <PeaPlant position={[1.5, 0, 1.5]} genotype={{ alleles: offspring[3], label: '' }} />
        </group>

      </Canvas>
    </SimulationLayout>
  );
};
