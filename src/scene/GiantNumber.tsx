import { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import { useSpring, a } from '@react-spring/three';
import * as THREE from 'three';
import { COLORS_GOOGLE } from '../state/designTokens';
import helvetikerBold from 'three/examples/fonts/helvetiker_bold.typeface.json';

export function GiantNumberCentered({ digit, visible, onComplete }: { digit: number; visible: boolean; onComplete?: () => void }) {
  const groupRef = useRef<THREE.Group>(null);
  const { camera } = useThree();
  
  // Use a ref for the base scale to dynamically update it without recreating springs
  const baseScaleRef = useRef(2.833);

  const { scaleProgress, posY } = useSpring({
    scaleProgress: visible ? 1.0 : 0.0,
    posY: visible ? 1.5 : 0.4,
    config: visible ? { tension: 170, friction: 14 } : { tension: 200, friction: 20 },
    onRest: () => { if (!visible && onComplete) onComplete(); }
  });

  useFrame((state) => {
    if (!groupRef.current) return;
    
    // Calculate exact 50% viewport height in world units at distance from camera to object
    if (camera instanceof THREE.PerspectiveCamera) {
      const distance = camera.position.z - 1.5; // object is at z=1.5
      const vFov = (camera.fov * Math.PI) / 180;
      const height = 2 * Math.tan(vFov / 2) * distance;
      // We want text height to be 50% of screen height -> height / 2.
      // Text raw height is 1.2
      baseScaleRef.current = (height / 2) / 1.2;
    }

    const t = state.clock.elapsedTime;
    if (visible) {
      groupRef.current.rotation.z = Math.sin(t * 1.5 * Math.PI * 2) * 0.08;
    }
    
    // Apply dynamic scale
    const s = scaleProgress.get() * baseScaleRef.current;
    groupRef.current.scale.set(s, s, s);
  });

  return (
    <a.group position-y={posY} ref={groupRef} position-z={1.5}>
      <Center>
        <Text3D
          font={helvetikerBold as any}
          size={1.2} height={0.18} bevelEnabled bevelSize={0.02}
        >
          {digit.toString()}
          <meshPhysicalMaterial color={COLORS_GOOGLE.goldEmissive} emissive="#ffaa00" emissiveIntensity={1.8} metalness={1} roughness={0.15} />
        </Text3D>
      </Center>
    </a.group>
  );
}
