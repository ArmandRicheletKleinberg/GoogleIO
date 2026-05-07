import { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';
import { CABINET_DIMS, CABINET_COLORS } from '../state/designTokens';

export function CoinTray({ position }: { position: [number, number, number] }) {
  const trayGeo = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-CABINET_DIMS.trayWidth/2, 0);
    shape.lineTo(CABINET_DIMS.trayWidth/2, 0);
    shape.lineTo(CABINET_DIMS.bodyWidth/2, CABINET_DIMS.trayHeight);
    shape.lineTo(-CABINET_DIMS.bodyWidth/2, CABINET_DIMS.trayHeight);
    shape.lineTo(-CABINET_DIMS.trayWidth/2, 0);

    const extrudeSettings = {
      depth: CABINET_DIMS.trayDepth,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 2,
      bevelSize: 0.02,
      bevelThickness: 0.02
    };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.translate(0, -CABINET_DIMS.trayHeight / 2, -CABINET_DIMS.trayDepth / 2);
    return geo;
  }, []);

  return (
    <group position={position}>
      <mesh geometry={trayGeo}>
        <meshPhysicalMaterial color={CABINET_COLORS.goldDeep} metalness={1} roughness={0.2} />
      </mesh>
      
      <mesh position={[0, CABINET_DIMS.trayHeight/2, CABINET_DIMS.trayDepth/2]}>
        <boxGeometry args={[CABINET_DIMS.trayWidth, 0.05, 0.05]} />
        <meshPhysicalMaterial color={CABINET_COLORS.goldHighlight} metalness={1} roughness={0.15} />
      </mesh>

      {Array.from({ length: 8 }).map((_, i) => (
        <group 
          key={i} 
          position={[
             (Math.random() - 0.5) * 1.5,
             -CABINET_DIMS.trayHeight/2 + 0.02,
             (Math.random() - 0.5) * 0.3 + 0.1
          ]}
          rotation={[-Math.PI/2, 0, Math.random() * Math.PI]}
        >
          <mesh>
            <cylinderGeometry args={[0.08, 0.08, 0.02, 16]} />
            <meshPhysicalMaterial color={i%2===0 ? CABINET_COLORS.goldHighlight : CABINET_COLORS.goldMid} metalness={1} roughness={0.2} />
          </mesh>
          <Text fontSize={0.06} color={CABINET_COLORS.goldRecess} position={[0, 0.011, 0]} rotation={[-Math.PI/2, 0, 0]}>
            0
          </Text>
        </group>
      ))}
    </group>
  );
}
