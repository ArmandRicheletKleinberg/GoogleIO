import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text3D, Center } from '@react-three/drei';
import * as THREE from 'three';
import helvetikerBold from 'three/examples/fonts/helvetiker_bold.typeface.json';

export function NineTeaser({ visible }: { visible: boolean }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!visible || !groupRef.current) return;
    const t = state.clock.elapsedTime;
    groupRef.current.position.y = 2.4 + Math.sin(t) * 0.1;
    groupRef.current.rotation.y = Math.sin(t * 0.5) * 0.2;
  });

  if (!visible) return null;

  return (
    <group ref={groupRef} position={[0, 2.4, 0.5]} scale={2.5}>
      <Center>
        <Text3D
          font={helvetikerBold as any}
          size={1.2} height={0.05} curveSegments={4}
        >
          {9}
          <meshBasicMaterial color="#ffaa00" wireframe transparent opacity={0.3} />
        </Text3D>
      </Center>
    </group>
  );
}
