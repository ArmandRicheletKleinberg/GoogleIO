import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useSpring, a } from '@react-spring/three';
import * as THREE from 'three';
import { CABINET_COLORS, COLORS_GOOGLE } from '../state/designTokens';

export function BackdropGlow({ isCelebrating }: { isCelebrating: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const { scale } = useSpring({
      scale: isCelebrating ? 1.4 : 1.0,
      config: { tension: 120, friction: 14 }
  });

  const texture = useMemo(() => {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const cx = size / 2;
    const cy = size / 2;

    const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cx);
    grad.addColorStop(0, CABINET_COLORS.ivoryGlow);
    grad.addColorStop(0.3, CABINET_COLORS.goldMid);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    const numRays = 24;
    const googleColors = [COLORS_GOOGLE.blue, COLORS_GOOGLE.red, COLORS_GOOGLE.yellow, COLORS_GOOGLE.green];
    
    for (let i = 0; i < numRays; i++) {
        const angle = (i / numRays) * Math.PI * 2;
        const nextAngle = ((i + 0.5) / numRays) * Math.PI * 2;
        
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, size * 0.8, angle, nextAngle);
        ctx.lineTo(cx, cy);
        
        let color: string = CABINET_COLORS.goldMid;
        if (i % 2 !== 0) {
            color = googleColors[Math.floor(i / 2) % 4];
        }
        
        const rayGrad = ctx.createRadialGradient(cx, cy, size*0.1, cx, cy, size*0.8);
        rayGrad.addColorStop(0, color);
        rayGrad.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.fillStyle = rayGrad;
        ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useFrame((_, delta) => {
      if (meshRef.current) {
          meshRef.current.rotation.z += 0.02 * delta;
          const pulse = 1.0 + Math.sin(performance.now() * 0.001) * 0.05;
          meshRef.current.scale.set(pulse, pulse, 1);
      }
  });

  return (
    <a.mesh position={[0, 0.5, -3.5]} scale={scale}>
      <planeGeometry args={[12, 12]} />
      <meshBasicMaterial map={texture} transparent blending={THREE.AdditiveBlending} depthWrite={false} />
    </a.mesh>
  );
}
