import { Reel } from './Reel';
import { CABINET_DIMS } from '../state/designTokens';

export function ReelBay({ spinning, targetSymbol, visible = true }: { spinning: boolean, targetSymbol: number, visible?: boolean }) {
  if (!visible) return null;
  return (
    <group position={[0, 0.4, 0]}>
      {/* Glass */}
      <mesh position={[0, 0, CABINET_DIMS.bodyDepth/2 - 0.02]}>
        <boxGeometry args={[CABINET_DIMS.reelWindowWidth, CABINET_DIMS.reelWindowHeight, 0.02]} />
        <meshPhysicalMaterial transmission={1} thickness={0.1} ior={1.5} roughness={0.05} clearcoat={1} envMapIntensity={1.5} />
      </mesh>
      
      {/* Reels */}
      <Reel position={[-0.6, 0, 0]} spinning={spinning} targetSymbol={targetSymbol} />
      <Reel position={[0, 0, 0]} spinning={spinning} targetSymbol={targetSymbol} />
      <Reel position={[0.6, 0, 0]} spinning={spinning} targetSymbol={targetSymbol} />
    </group>
  );
}
