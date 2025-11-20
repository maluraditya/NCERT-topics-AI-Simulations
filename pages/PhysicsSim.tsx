import React, { useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line, Grid, Stars } from '@react-three/drei';
import { SimulationLayout } from '../components/SimulationLayout';
import { PHYSICS_DATA } from '../constants';
import * as THREE from 'three';

type OpticType = 'convex-lens' | 'concave-lens' | 'plane-mirror';

const OpticalElement: React.FC<{ type: OpticType }> = ({ type }) => {
  if (type === 'convex-lens') {
    return (
      <group>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[0.2, 1.5, 1.5]}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshPhysicalMaterial transmission={0.9} roughness={0} thickness={1} color="cyan" transparent opacity={0.4} />
        </mesh>
        <Text position={[0, 1.8, 0]} fontSize={0.3} color="white">Convex Lens</Text>
      </group>
    );
  }
  if (type === 'concave-lens') {
    return (
      <group>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[0.2, 1.5, 1.5]}>
          <cylinderGeometry args={[1, 1, 0.5, 32]} />
          <meshPhysicalMaterial transmission={0.9} roughness={0} thickness={1} color="cyan" transparent opacity={0.4} />
          {/* Visual trick: subtractive geometry is hard in simple threejs, using a cylinder to represent the "plane" of the lens for now */}
        </mesh>
        <Text position={[0, 1.8, 0]} fontSize={0.3} color="white">Concave Lens</Text>
      </group>
    );
  }
  return (
    <group>
      <mesh rotation={[0, 0, 0]} scale={[0.1, 3, 3]}>
        <boxGeometry />
        <meshStandardMaterial color="#aaa" metalness={1} roughness={0.1} />
      </mesh>
      <Text position={[0, 1.8, 0]} fontSize={0.3} color="white">Plane Mirror</Text>
    </group>
  );
};

const Rays: React.FC<{ u: number; f: number; type: OpticType }> = ({ u, f, type }) => {
  // u is object distance (negative by convention usually, but here slider gives magnitude)
  // convention: object on left (-x), light travels to right (+x)
  const objX = -u;
  const h = 1.5; // Object height

  // Lens Formula: 1/v - 1/u = 1/f => 1/v = 1/f + 1/u
  // Note: In sign convention, u is negative. So if input u is absolute distance:
  // 1/v = 1/f + 1/(-u)
  
  let v = 0;
  let imageH = 0;

  if (type === 'convex-lens') {
    // f is positive
    v = 1 / ((1 / f) + (1 / -u));
    // m = v/u = I/O
    const m = v / -u;
    imageH = m * h;
  } else if (type === 'concave-lens') {
    // f is negative
    const negF = -f;
    v = 1 / ((1 / negF) + (1 / -u));
    const m = v / -u;
    imageH = m * h;
  } else {
    // Plane mirror
    // v = -u (virtual image behind mirror)
    v = u; // coordinate is +u on right side
    imageH = h;
  }

  // Points for Ray 1: Parallel to axis, then through focus
  const ray1Start = new THREE.Vector3(objX, h, 0);
  const ray1LensHit = new THREE.Vector3(0, h, 0);
  
  let ray1End = new THREE.Vector3(10, h, 0); // Default fallback

  if (type === 'convex-lens') {
    // Passes through F2 (+f, 0)
    // Line eq: y - y1 = m(x - x1). Point (0,h) and (f,0). Slope m = (0-h)/(f-0) = -h/f
    // At x=v, y should be imageH. Let's draw line to image point.
    ray1End = new THREE.Vector3(v, imageH, 0);
    // Extend beyond image
    const dir = new THREE.Vector3().subVectors(ray1End, ray1LensHit).normalize();
    ray1End = ray1LensHit.clone().add(dir.multiplyScalar(15));
  } else if (type === 'concave-lens') {
    // Diverges, appears to come from F1 (-f, 0)
    // Virtual path
    ray1End = new THREE.Vector3(5, h + 2, 0); // Diverging up
  } else {
     // Reflection
     ray1End = new THREE.Vector3(objX, h, 0); // Reflect back same path? No, parallel ray reflects back?
     // Plane mirror logic: Ray parallel hits, reflects back? No.
     // Let's stick to standard tip-to-eye logic for mirrors or just simplified
     ray1End = new THREE.Vector3(-10, h, 0);
  }

  // Ray 2: Through Optical Center (0,0)
  const ray2Start = new THREE.Vector3(objX, h, 0);
  const ray2End = new THREE.Vector3(v, imageH, 0);
  const ray2Dir = new THREE.Vector3().subVectors(ray2End, ray2Start).normalize();
  const ray2Far = ray2Start.clone().add(ray2Dir.multiplyScalar(20));

  return (
    <group>
       {/* Object Arrow */}
       <Line points={[[-u, 0, 0], [-u, h, 0]]} color="yellow" lineWidth={3} />
       <Text position={[-u, -0.5, 0]} fontSize={0.3} color="yellow">Object (u)</Text>

       {/* Image Arrow */}
       { type !== 'concave-lens' && (
          <>
            <Line points={[[v, 0, 0], [v, imageH, 0]]} color="lime" lineWidth={3} dashed={v < 0} />
            <Text position={[v, -0.5, 0]} fontSize={0.3} color="lime">Image (v)</Text>
          </>
       )}
       
       {/* Rays for Convex Lens (Simplified for visual clarity) */}
       {type === 'convex-lens' && (
         <>
            {/* Parallel Ray */}
            <Line points={[ray1Start, ray1LensHit]} color="red" lineWidth={2} />
            <Line points={[ray1LensHit, new THREE.Vector3(v, imageH, 0)]} color="red" lineWidth={2} />
            <Line points={[new THREE.Vector3(v, imageH, 0), ray1End]} color="red" lineWidth={2} />
            
            {/* Center Ray */}
            <Line points={[ray2Start, new THREE.Vector3(v, imageH, 0)]} color="orange" lineWidth={2} />
            <Line points={[new THREE.Vector3(v, imageH, 0), ray2Far]} color="orange" lineWidth={2} />
         </>
       )}

       {/* Plane Mirror Reflection Simple */}
       {type === 'plane-mirror' && (
          <>
            {/* Incident */}
            <Line points={[[-u, h, 0], [0, h/2, 0]]} color="red" lineWidth={2} />
            {/* Reflected (angle i = angle r) */}
            <Line points={[[0, h/2, 0], [-u, 0, 0]]} color="red" lineWidth={2} />
            {/* Virtual projection */}
            <Line points={[[0, h/2, 0], [u, 0, 0]]} color="white" lineWidth={1} dashed />
            <Line points={[[u, 0, 0], [u, h, 0]]} color="lime" lineWidth={3} dashed />
          </>
       )}
    </group>
  );
};

export const PhysicsSim: React.FC = () => {
  const [opticType, setOpticType] = useState<OpticType>('convex-lens');
  const [u, setU] = useState(6); // Object distance
  const [f, setF] = useState(3); // Focal length

  const controls = (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-2">
        {(['convex-lens', 'concave-lens', 'plane-mirror'] as OpticType[]).map((t) => (
          <button
            key={t}
            onClick={() => setOpticType(t)}
            className={`px-3 py-2 text-xs font-semibold rounded-lg border ${opticType === t ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-600 text-slate-400 hover:bg-slate-700'}`}
          >
            {t.replace('-', ' ').toUpperCase()}
          </button>
        ))}
      </div>

      <div>
        <label className="flex justify-between text-sm text-slate-300 mb-1">
          <span>Object Distance (u)</span>
          <span className="font-mono text-blue-400">{u.toFixed(1)}m</span>
        </label>
        <input 
          type="range" min="4" max="12" step="0.1" value={u}
          onChange={(e) => setU(parseFloat(e.target.value))}
          className="w-full accent-blue-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
        />
      </div>

      {opticType !== 'plane-mirror' && (
        <div>
          <label className="flex justify-between text-sm text-slate-300 mb-1">
            <span>Focal Length (f)</span>
            <span className="font-mono text-blue-400">{f.toFixed(1)}m</span>
          </label>
          <input 
            type="range" min="2" max="5" step="0.1" value={f}
            onChange={(e) => setF(parseFloat(e.target.value))}
            className="w-full accent-blue-500 h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      )}
    </div>
  );

  return (
    <SimulationLayout 
      title="Optics Bench" 
      ncertData={PHYSICS_DATA} 
      controls={controls}
      onReset={() => { setU(6); setF(3); }}
    >
      <Canvas camera={{ position: [0, 5, 15], fov: 45 }}>
        <color attach="background" args={['#020617']} />
        {/* Background Ambience */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <OrbitControls enablePan={true} enableZoom={true} maxPolarAngle={Math.PI / 2} />
        
        <Grid infiniteGrid fadeDistance={30} sectionColor="#4f4f4f" cellColor="#1e293b" />
        
        {/* Principal Axis */}
        <Line points={[[-20, 0, 0], [20, 0, 0]]} color="gray" lineWidth={1} />
        
        <OpticalElement type={opticType} />
        <Rays u={u} f={f} type={opticType} />

        {/* Focal Points Visuals */}
        {opticType !== 'plane-mirror' && (
          <>
            <mesh position={[f, 0, 0]}>
              <sphereGeometry args={[0.1]} />
              <meshBasicMaterial color="red" />
            </mesh>
            <Text position={[f, -0.5, 0]} fontSize={0.2} color="red">F2</Text>

            <mesh position={[-f, 0, 0]}>
              <sphereGeometry args={[0.1]} />
              <meshBasicMaterial color="red" />
            </mesh>
            <Text position={[-f, -0.5, 0]} fontSize={0.2} color="red">F1</Text>
          </>
        )}

      </Canvas>
    </SimulationLayout>
  );
};
