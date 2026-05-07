import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { COLORS_GOOGLE } from '../../state/designTokens';

export function ZeroRain({ count = 200, active = false }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  
  const particles = useMemo(() => {
    return Array.from({ length: count }, () => {
      return {
        pos: new THREE.Vector3(
          (Math.random() - 0.5) * 6,
          4 + Math.random() * 5,
          -1 + Math.random() * 3
        ),
        speed: 2 + Math.random() * 3,
        rotSpeed: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(0.05),
        rot: new THREE.Vector3()
      };
    });
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;
    meshRef.current.visible = active;
    if (!active) return;

    particles.forEach((p, i) => {
      p.pos.y -= p.speed * delta;
      if (p.pos.y < -3) {
        p.pos.y = 4 + Math.random() * 2;
      }
      p.rot.add(p.rotSpeed);
      dummy.position.copy(p.pos);
      dummy.rotation.set(p.rot.x, p.rot.y, p.rot.z);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(i, dummy.matrix);
    });
    meshRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, count]}>
      <torusGeometry args={[0.1, 0.03, 8, 16]} />
      <meshPhysicalMaterial color={COLORS_GOOGLE.goldVivid} emissive="#664400" metalness={1} roughness={0.2} />
    </instancedMesh>
  );
}
