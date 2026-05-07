import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { CABINET_COLORS, CABINET_DIMS } from '../state/designTokens';
import { Pilaster } from './Pilaster';
import { CoinTray } from './CoinTray';
import { Marquee } from './Marquee';

export function Cabinet({ mode, isJackpot }: { mode: string; isJackpot: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const winLineRef = useRef<THREE.Mesh>(null);
  const shakeRef = useRef(0);

  const flutedBandTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    for (let i = 0; i < 24; i++) {
        const x = i * (512 / 24);
        ctx.fillStyle = CABINET_COLORS.goldMid;
        ctx.fillRect(x, 0, (512/24) * 0.7, 64);
        ctx.fillStyle = CABINET_COLORS.goldDeep;
        ctx.fillRect(x + (512/24) * 0.7, 0, (512/24) * 0.3, 64);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  const decoPanelTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 64;
    const ctx = canvas.getContext('2d')!;
    ctx.fillStyle = CABINET_COLORS.goldMid;
    ctx.fillRect(0,0,256,64);
    ctx.strokeStyle = CABINET_COLORS.goldRecess;
    ctx.lineWidth = 4;
    for(let i=0; i<5; i++) {
        ctx.beginPath();
        ctx.arc(128, -20, 40 + i*15, 0, Math.PI);
        ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useFrame((state, delta) => {
    if (isJackpot) {
      shakeRef.current = Math.min(1, shakeRef.current + delta * 5);
      const intensity = Math.max(0, 1 - shakeRef.current);
      if (groupRef.current) {
        groupRef.current.position.x = (Math.random() - 0.5) * 0.025 * intensity;
        groupRef.current.position.y = (Math.random() - 0.5) * 0.025 * intensity;
      }
    } else {
      shakeRef.current = 0;
      if (groupRef.current) {
        groupRef.current.position.set(0, 0, 0);
        const t = state.clock.elapsedTime;
        groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.02;
      }
    }

    if (winLineRef.current && !isJackpot) {
        const t = state.clock.elapsedTime;
        if (Math.floor(t * 5) % 2 === 0) {
            (winLineRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.3 + Math.random() * 0.3;
        }
    } else if (winLineRef.current && isJackpot) {
        (winLineRef.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.0;
    }
  });

  const bodyY = 0.2;
  const marqueeY = bodyY + CABINET_DIMS.bodyHeight / 2 - 0.15;

  return (
    <group ref={groupRef}>
      <Marquee position={[0, marqueeY, 0]} />

      {/* Upper Cornice */}
      <mesh position={[0, bodyY + CABINET_DIMS.bodyHeight / 2 - 0.08, CABINET_DIMS.bodyDepth/2 + 0.03]}>
          <boxGeometry args={[CABINET_DIMS.bodyWidth, 0.16, 0.06]} />
          <meshPhysicalMaterial map={flutedBandTex} color={CABINET_COLORS.goldMid} metalness={1} roughness={0.2} />
      </mesh>
      
      {/* Top Finials */}
      <mesh position={[-CABINET_DIMS.bodyWidth/2 + 0.1, bodyY + CABINET_DIMS.bodyHeight / 2 + 0.06, CABINET_DIMS.bodyDepth/2 + 0.03]}>
          <sphereGeometry args={[0.06]} />
          <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.15} />
      </mesh>
      <mesh position={[CABINET_DIMS.bodyWidth/2 - 0.1, bodyY + CABINET_DIMS.bodyHeight / 2 + 0.06, CABINET_DIMS.bodyDepth/2 + 0.03]}>
          <sphereGeometry args={[0.06]} />
          <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.15} />
      </mesh>

      {/* Body */}
      <RoundedBox args={[CABINET_DIMS.bodyWidth, CABINET_DIMS.bodyHeight, CABINET_DIMS.bodyDepth]} position={[0, bodyY, 0]} radius={0.12}>
        <meshPhysicalMaterial color={CABINET_COLORS.goldMid} metalness={1} roughness={0.18} clearcoat={0.85} clearcoatRoughness={0.15} />
      </RoundedBox>

      {/* Left and Right Pilasters */}
      <Pilaster position={[-CABINET_DIMS.bodyWidth/2 + CABINET_DIMS.pilasterWidth/2 + 0.04, bodyY, CABINET_DIMS.bodyDepth/2 + 0.05]} />
      <Pilaster position={[CABINET_DIMS.bodyWidth/2 - CABINET_DIMS.pilasterWidth/2 - 0.04, bodyY, CABINET_DIMS.bodyDepth/2 + 0.05]} />

      {/* Reel Window Frame */}
      <RoundedBox args={[CABINET_DIMS.reelWindowWidth + 0.15, CABINET_DIMS.reelWindowHeight + 0.15, 0.03]} position={[0, bodyY + 0.2, CABINET_DIMS.bodyDepth/2 + 0.01]} radius={0.05}>
          <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.15} />
      </RoundedBox>

      {/* Win Line */}
      <mesh position={[0, bodyY + 0.2, CABINET_DIMS.bodyDepth/2 + 0.04]} ref={winLineRef}>
          <boxGeometry args={[CABINET_DIMS.reelWindowWidth, CABINET_DIMS.winLineThickness, 0.005]} />
          <meshStandardMaterial color={CABINET_COLORS.redAccent} emissive={CABINET_COLORS.redAccent} emissiveIntensity={0.5} />
      </mesh>

      {/* Coin Slot */}
      <mesh position={[0, bodyY - 0.6, CABINET_DIMS.bodyDepth/2 + 0.01]}>
          <boxGeometry args={[0.18, 0.04, 0.02]} />
          <meshStandardMaterial color="#1a1208" roughness={0.9} />
      </mesh>

      {/* Lower Deco Panel */}
      <mesh position={[0, bodyY - 0.9, CABINET_DIMS.bodyDepth/2 + 0.02]}>
          <boxGeometry args={[1.4, 0.45, 0.01]} />
          <meshPhysicalMaterial map={decoPanelTex} metalness={1} roughness={0.25} color={CABINET_COLORS.goldMid} />
      </mesh>

      {/* Lower Cornice */}
      <mesh position={[0, bodyY - CABINET_DIMS.bodyHeight / 2 + 0.08, CABINET_DIMS.bodyDepth/2 + 0.03]}>
          <boxGeometry args={[CABINET_DIMS.bodyWidth, 0.16, 0.06]} />
          <meshPhysicalMaterial map={flutedBandTex} color={CABINET_COLORS.goldMid} metalness={1} roughness={0.2} />
      </mesh>

      {/* Coin Tray */}
      <CoinTray position={[0, bodyY - CABINET_DIMS.bodyHeight / 2 - CABINET_DIMS.trayHeight/2 + 0.05, CABINET_DIMS.bodyDepth/2 + CABINET_DIMS.trayDepth/2 - 0.1]} />

    </group>
  );
}
