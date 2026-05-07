import { useRef } from 'react';
import * as THREE from 'three';
import { Text, RoundedBox } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { CABINET_COLORS, COLORS_GOOGLE, CABINET_DIMS } from '../state/designTokens';

export function Marquee({ position }: { position: [number, number, number] }) {
  const bulbRefs = useRef<THREE.Mesh[]>([]);
  const crystalRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 5;
    bulbRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (mat && mat.color) {
         const wave = Math.sin(t - i * 0.5) * 0.5 + 0.5;
         mat.color.setScalar(wave > 0.8 ? 1.5 : 0.5);
      }
    });
    
    if (crystalRef.current) {
        const mat = crystalRef.current.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 0.8 + Math.sin(state.clock.elapsedTime * Math.PI * 1.2) * 0.6;
    }
  });

  const bulbColors = [COLORS_GOOGLE.blue, COLORS_GOOGLE.red, COLORS_GOOGLE.yellow, COLORS_GOOGLE.green];
  const numBulbs = 18;

  const flourishCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0.2, 0.1, 0),
      new THREE.Vector3(0.3, -0.1, 0),
      new THREE.Vector3(0.1, -0.2, 0),
      new THREE.Vector3(-0.05, -0.05, 0)
  ]);

  return (
    <group position={position}>
      <mesh position={[0, 0, 0]}>
        <torusGeometry args={[1.4, 0.1, 16, 32, Math.PI]} />
        <meshPhysicalMaterial color={CABINET_COLORS.goldMid} metalness={1} roughness={0.18} />
      </mesh>
      
      <mesh position={[0, 1.4 + CABINET_DIMS.crownPeakHeight/2, 0]}>
          <coneGeometry args={[0.15, CABINET_DIMS.crownPeakHeight, 4]} />
          <meshPhysicalMaterial color={CABINET_COLORS.goldMid} metalness={1} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.4 + CABINET_DIMS.crownPeakHeight, 0]} ref={crystalRef}>
          <sphereGeometry args={[0.04]} />
          <meshStandardMaterial color={CABINET_COLORS.redAccent} emissive={CABINET_COLORS.redAccent} emissiveIntensity={1} />
      </mesh>

      <mesh position={[1.4, 0.2, 0]}>
         <tubeGeometry args={[flourishCurve, 20, 0.05, 8, false]} />
         <meshPhysicalMaterial color={CABINET_COLORS.goldMid} metalness={1} roughness={0.18} />
      </mesh>
      <mesh position={[-1.4, 0.2, 0]} scale={[-1, 1, 1]}>
         <tubeGeometry args={[flourishCurve, 20, 0.05, 8, false]} />
         <meshPhysicalMaterial color={CABINET_COLORS.goldMid} metalness={1} roughness={0.18} />
      </mesh>

      <RoundedBox args={[1.66, 0.36, 0.03]} position={[0, 0.55, 0.04]} radius={0.05}>
          <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.2} />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.32, 0.04]} position={[0, 0.55, 0.05]} radius={0.05}>
          <meshPhysicalMaterial color={CABINET_COLORS.redAccent} roughness={0.6} />
      </RoundedBox>
      
      <Text fontSize={0.24} color={CABINET_COLORS.cream} outlineColor={CABINET_COLORS.redDeep} outlineWidth={0.01} position={[0, 0.55, 0.08]}>
        GOOGLE JACKPOT
      </Text>

      <Text fontSize={0.1} color={CABINET_COLORS.ivoryGlow} position={[0, 0.25, 0.03]}>
        I/O '26
      </Text>

      {Array.from({ length: numBulbs }).map((_, i) => {
        const angle = (i / (numBulbs - 1)) * Math.PI;
        const x = Math.cos(angle) * 1.5;
        const y = Math.sin(angle) * 1.5;
        const baseColor = bulbColors[i % 4];
        
        return (
          <mesh 
            key={i} 
            position={[-x, y, 0.1]} 
            ref={(el) => { if (el) bulbRefs.current[i] = el; }}
          >
            <sphereGeometry args={[0.05]} />
            <meshBasicMaterial color={baseColor} />
          </mesh>
        );
      })}
    </group>
  );
}
