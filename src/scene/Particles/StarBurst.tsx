import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS_GOOGLE } from '../../state/designTokens';

export function StarBurst({ count, duration = 300, position = [0,0,0] }: { count: number, duration?: number, position?: [number,number,number] }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const startTime = useRef(performance.now());
  
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const speed = 2 + Math.random() * 5;
      return {
        velocity: new THREE.Vector3(
          Math.sin(phi) * Math.cos(theta),
          Math.sin(phi) * Math.sin(theta),
          Math.cos(phi)
        ).multiplyScalar(speed),
        color: new THREE.Color(
          Math.random() > 0.5 ? COLORS_GOOGLE.goldEmissive : 
            [COLORS_GOOGLE.blue, COLORS_GOOGLE.red, COLORS_GOOGLE.yellow, COLORS_GOOGLE.green][Math.floor(Math.random() * 4)]
        )
      };
    });
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame(() => {
    if (!meshRef.current) return;
    const now = performance.now();
    const elapsed = now - startTime.current;
    const progress = elapsed / duration;
    
    if (progress > 1) {
      meshRef.current.visible = false;
      return;
    }

    particles.forEach((p, i) => {
      const ds = p.velocity.clone().multiplyScalar(elapsed / 1000);
      dummy.position.set(position[0] + ds.x, position[1] + ds.y, position[2] + ds.z);
      const scale = Math.max(0, 1 - progress);
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
      meshRef.current!.setColorAt(i, p.color);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
    if(meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <octahedronGeometry args={[0.08, 0]} />
      <meshBasicMaterial toneMapped={false} />
    </instancedMesh>
  );
}
