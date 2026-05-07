import { useMemo } from 'react';
import * as THREE from 'three';
import { CABINET_DIMS, CABINET_COLORS } from '../state/designTokens';

export function Pilaster({ position }: { position: [number, number, number] }) {
  const flutingTex = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d')!;
    // 6 grooves
    for (let i = 0; i < 6; i++) {
        const x = i * (128 / 6);
        ctx.fillStyle = CABINET_COLORS.goldMid;
        ctx.fillRect(x, 0, (128/6) * 0.8, 128);
        ctx.fillStyle = CABINET_COLORS.goldDeep;
        ctx.fillRect(x + (128/6) * 0.8, 0, (128/6) * 0.2, 128);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }, []);

  const shaftHeight = CABINET_DIMS.bodyHeight - 0.4;

  return (
    <group position={position}>
      {/* Capital */}
      <mesh position={[0, shaftHeight / 2 + 0.05, 0]}>
        <cylinderGeometry args={[0.16, 0.13, 0.10, 16]} />
        <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.18} />
      </mesh>
      {/* Shaft */}
      <mesh>
        <cylinderGeometry args={[0.11, 0.11, shaftHeight, 16]} />
        <meshPhysicalMaterial map={flutingTex} color={CABINET_COLORS.goldMid} metalness={1} roughness={0.18} />
      </mesh>
      {/* Base */}
      <mesh position={[0, -shaftHeight / 2 - 0.05, 0]}>
        <cylinderGeometry args={[0.13, 0.16, 0.10, 16]} />
        <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.18} />
      </mesh>
    </group>
  );
}
