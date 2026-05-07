import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { CABINET_COLORS } from '../state/designTokens';

export function AmbientParticles() {
  const coinsRef = useRef<THREE.InstancedMesh>(null);
  const sparklesRef = useRef<THREE.InstancedMesh>(null);
  
  const dummy = useMemo(() => new THREE.Object3D(), []);
  
  const numCoins = 30;
  const numSparkles = 80;

  const coinsData = useMemo(() => {
      return Array.from({ length: numCoins }).map(() => ({
          pos: new THREE.Vector3(
              (Math.random() - 0.5) * 10,
              (Math.random() - 0.2) * 8,
              (Math.random() - 0.5) * 6 - 1
          ),
          phaseY: Math.random() * Math.PI * 2,
          rotY: Math.random() * Math.PI * 2,
          speedRot: (Math.random() - 0.5) * 1.5,
          speedDrift: new THREE.Vector3((Math.random()-0.5)*0.2, 0, (Math.random()-0.5)*0.2)
      }));
  }, []);

  const sparklesData = useMemo(() => {
      return Array.from({ length: numSparkles }).map(() => ({
          pos: new THREE.Vector3(
              (Math.random() - 0.5) * 12,
              (Math.random() - 0.5) * 12,
              (Math.random() - 0.5) * 8 - 2
          ),
          speedDrift: new THREE.Vector3((Math.random()-0.5)*0.3, (Math.random()-0.5)*0.3, (Math.random()-0.5)*0.3)
      }));
  }, []);

  useFrame((state, delta) => {
      const t = state.clock.elapsedTime;
      
      if (coinsRef.current) {
          coinsData.forEach((coin, i) => {
              coin.pos.addScaledVector(coin.speedDrift, delta);
              if (coin.pos.x > 5) coin.pos.x = -5;
              if (coin.pos.x < -5) coin.pos.x = 5;
              
              const yOff = Math.sin(t * 0.3 + coin.phaseY) * 0.15;
              
              dummy.position.copy(coin.pos);
              dummy.position.y += yOff;
              
              coin.rotY += coin.speedRot * delta;
              dummy.rotation.set(Math.PI/2, coin.rotY, Math.PI/4);
              
              dummy.updateMatrix();
              coinsRef.current!.setMatrixAt(i, dummy.matrix);
          });
          coinsRef.current.instanceMatrix.needsUpdate = true;
      }
      
      if (sparklesRef.current) {
          sparklesData.forEach((sparkle, i) => {
              sparkle.pos.addScaledVector(sparkle.speedDrift, delta);
              if (sparkle.pos.y > 6) sparkle.pos.y = -6;
              if (sparkle.pos.y < -6) sparkle.pos.y = 6;
              if (sparkle.pos.x > 6) sparkle.pos.x = -6;
              if (sparkle.pos.x < -6) sparkle.pos.x = 6;
              
              dummy.position.copy(sparkle.pos);
              dummy.rotation.set(t, t*1.2, t*0.8);
              
              dummy.updateMatrix();
              sparklesRef.current!.setMatrixAt(i, dummy.matrix);
          });
          sparklesRef.current.instanceMatrix.needsUpdate = true;
      }
  });

  const texture = useMemo(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d')!;
      ctx.fillStyle = CABINET_COLORS.goldDeep;
      ctx.fillRect(0,0,64,64);
      ctx.fillStyle = CABINET_COLORS.goldHighlight;
      ctx.font = 'bold 40px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('0', 32, 32);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
  }, []);

  return (
      <group>
          <instancedMesh ref={coinsRef} args={[undefined, undefined, numCoins]}>
              <cylinderGeometry args={[0.08, 0.08, 0.012, 16]} />
              <meshPhysicalMaterial map={texture} transparent opacity={0.7} metalness={1} roughness={0.2} color={CABINET_COLORS.goldMid} />
          </instancedMesh>

          <instancedMesh ref={sparklesRef} args={[undefined, undefined, numSparkles]}>
              <octahedronGeometry args={[0.02, 0]} />
              <meshBasicMaterial color={CABINET_COLORS.goldHighlight} transparent opacity={0.7} />
          </instancedMesh>
      </group>
  );
}
