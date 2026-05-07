import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSymbolAtlas } from '../textures/symbolFactory';

export function Reel({ 
  spinning, 
  targetSymbol, 
  position 
}: { 
  spinning: boolean; 
  targetSymbol: number; 
  position: [number, number, number];
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useMemo(() => createSymbolAtlas(), []);
  
  const state = useRef({
    speed: 0,
    offset: 0,
    stopping: false
  });

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    
    if (spinning) {
      state.current.stopping = false;
      state.current.speed = THREE.MathUtils.lerp(state.current.speed, 25, delta * 5);
    } else {
      if (state.current.speed > 0) {
        state.current.stopping = true;
      }
    }

    if (state.current.stopping) {
      const slotHeight = 1 / 11;
      const targetOffset = -(targetSymbol * slotHeight);
      
      let curr = state.current.offset % 1;
      if (curr > 0) curr -= 1;
      
      let diff = targetOffset - curr;
      if (diff > 0) diff -= 1;
      
      if (state.current.speed < 1 && Math.abs(diff) < 0.02) {
        state.current.speed = 0;
        state.current.offset = targetOffset;
        state.current.stopping = false;
      } else {
        state.current.speed = THREE.MathUtils.lerp(state.current.speed, 1, delta * 3);
      }
    }

    state.current.offset -= state.current.speed * delta * 0.1;
    
    if (meshRef.current.material) {
      const mat = meshRef.current.material as THREE.MeshPhysicalMaterial;
      if (mat.map) {
        mat.map.offset.y = state.current.offset;
      }
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.5, 0.5, 0.5, 32]} />
      <meshPhysicalMaterial 
        map={texture} 
        color="#ffffff"
        metalness={0.1}
        roughness={0.4}
        clearcoat={0.5}
      />
    </mesh>
  );
}
