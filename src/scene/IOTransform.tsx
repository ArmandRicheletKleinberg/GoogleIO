import { useRef } from 'react';
import { useSpring, a } from '@react-spring/three';
import { Torus } from '@react-three/drei';
import * as THREE from 'three';
import { COLORS_GOOGLE } from '../state/designTokens';
import { soundEngine } from '../audio/soundEngine';

export function IOTransform({ onComplete }: { onComplete?: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  
  const { flagPos, flagRot, flagScaleY } = useSpring({
    from: { flagPos: [-0.72, 0.55, 0], flagRot: Math.PI/4.5, flagScaleY: 1 },
    to: async (next) => {
      await next({ flagPos: [0, 0, 0.1], flagRot: Math.PI/3.2, config: { tension: 180, friction: 18 } });
      await new Promise(resolve => setTimeout(resolve, 200));
      await next({ flagPos: [0, 0, 0.05], flagRot: Math.PI/2.8, flagScaleY: 1.15, config: { tension: 180, friction: 18 } });
    }
  });

  const { serifScaleX } = useSpring({
    from: { serifScaleX: 0 },
    to: async (next) => {
      await new Promise(resolve => setTimeout(resolve, 200));
      await next({ serifScaleX: 1.0, config: { tension: 220, friction: 22 } });
    }
  });

  const { emissiveInt, groupRotY } = useSpring({
    from: { emissiveInt: 1.8, groupRotY: 0 },
    to: async (next) => {
      await new Promise(resolve => setTimeout(resolve, 1100));
      soundEngine.playShimmer();
      await next({ emissiveInt: 3.2, groupRotY: 0.05, config: { tension: 300, friction: 10 } });
      await next({ emissiveInt: 2.4, groupRotY: 0, config: { tension: 120, friction: 14 } });
      if (onComplete) onComplete();
    }
  });

  return (
    <a.group ref={groupRef} position={[0, 1.5, 1.5]} scale={2.8} rotation-y={groupRotY}>
      <a.mesh position={[-0.55, 0, 0]}>
        <boxGeometry args={[0.18, 1.4, 0.18]} />
        <a.meshPhysicalMaterial color={COLORS_GOOGLE.goldEmissive} emissive="#ffaa00" emissiveIntensity={emissiveInt} metalness={1} roughness={0.15} />
      </a.mesh>
      
      <a.mesh 
        position={flagPos as any} 
        rotation-z={flagRot}
        scale-y={flagScaleY}
      >
        <boxGeometry args={[0.18, 0.5, 0.18]} />
        <a.meshPhysicalMaterial color={COLORS_GOOGLE.goldEmissive} emissive="#ffaa00" emissiveIntensity={emissiveInt} metalness={1} roughness={0.15} />
      </a.mesh>
      
      <a.mesh position={[-0.55, 0.65, 0]} scale-x={serifScaleX}>
        <boxGeometry args={[0.5, 0.18, 0.18]} />
        <a.meshPhysicalMaterial color={COLORS_GOOGLE.goldEmissive} emissive="#ffaa00" emissiveIntensity={emissiveInt} metalness={1} roughness={0.15} />
      </a.mesh>
      
      <a.mesh position={[-0.55, -0.65, 0]} scale-x={serifScaleX}>
        <boxGeometry args={[0.5, 0.18, 0.18]} />
        <a.meshPhysicalMaterial color={COLORS_GOOGLE.goldEmissive} emissive="#ffaa00" emissiveIntensity={emissiveInt} metalness={1} roughness={0.15} />
      </a.mesh>

      <Torus args={[0.45, 0.13, 24, 64]} position={[0.55, 0, 0]}>
        <a.meshPhysicalMaterial color={COLORS_GOOGLE.goldEmissive} emissive="#ffaa00" emissiveIntensity={emissiveInt} metalness={1} roughness={0.15} />
      </Torus>
    </a.group>
  );
}
