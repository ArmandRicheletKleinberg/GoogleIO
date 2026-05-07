import { useRef, useEffect } from 'react';
import { useSpring, a } from '@react-spring/three';
import { Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { soundEngine } from '../audio/soundEngine';

export function Lever({ 
  onPull, 
  idleFlag = false,
  autoPull = false 
}: { 
  onPull: () => void; 
  idleFlag?: boolean;
  autoPull?: boolean;
}) {
  const [{ rot }, api] = useSpring(() => ({ rot: 0 }));

  useEffect(() => {
    if (autoPull) {
      soundEngine.playKachunk();
      api.start({ rot: Math.PI / 3, config: { tension: 120, friction: 14 } });
      setTimeout(() => {
        api.start({ rot: 0, config: { tension: 80, friction: 12 } });
        onPull();
      }, 400);
    }
  }, [autoPull, api, onPull]);

  const handlePointerDown = () => {
    if (idleFlag && !autoPull) {
      soundEngine.playKachunk();
      api.start({ rot: Math.PI / 3, config: { tension: 200, friction: 10 } });
      setTimeout(() => {
        api.start({ rot: 0, config: { tension: 80, friction: 12 } });
        onPull();
      }, 300);
    }
  };

  return (
    <a.group 
      position={[1.3, 0.1, 0.2]} 
      rotation-x={rot} 
      onPointerDown={handlePointerDown}
    >
      <Cylinder args={[0.08, 0.08, 0.2, 16]} position={[0,0,0]} rotation={[0,0,Math.PI/2]}>
        <meshPhysicalMaterial color="#555" metalness={1} roughness={0.3} />
      </Cylinder>
      <Cylinder args={[0.04, 0.04, 1.2, 16]} position={[0.2, 0.6, 0]}>
        <meshPhysicalMaterial color="#ddd" metalness={1} roughness={0.1} />
      </Cylinder>
      <Sphere args={[0.15, 32, 32]} position={[0.2, 1.2, 0]}>
        <meshPhysicalMaterial color="#EA4335" metalness={0.2} roughness={0.2} clearcoat={1} />
      </Sphere>
    </a.group>
  );
}
