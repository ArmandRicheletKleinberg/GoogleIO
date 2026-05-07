import { ContactShadows, Environment } from '@react-three/drei';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import { COLORS_GOOGLE, CABINET_COLORS, ENVIRONMENT_PRESET } from '../state/designTokens';

export function Stage({ frozen }: { frozen: boolean }) {
  return (
    <>
      <color attach="background" args={[COLORS_GOOGLE.deepBlack]} />
      <fog attach="fog" args={[COLORS_GOOGLE.deepBlack, 8, 22]} />
      
      <ambientLight intensity={frozen ? 0.05 : 0.10} />
      
      <directionalLight 
        position={[4, 6, 4]} 
        intensity={frozen ? 0.8 : 1.7} 
        color={COLORS_GOOGLE.cream} 
        castShadow 
        shadow-mapSize={[2048, 2048]} 
      />
      
      <directionalLight 
        position={[0, -2, 4]} 
        intensity={frozen ? 0.3 : 0.6} 
        color={CABINET_COLORS.cream} 
      />

      <pointLight 
        position={[-3, 2, 3]} 
        intensity={frozen ? 0.6 : 1.2} 
        color={COLORS_GOOGLE.red} 
        distance={10} 
      />
      <pointLight 
        position={[3, 2, 3]} 
        intensity={frozen ? 0.6 : 1.2} 
        color={COLORS_GOOGLE.blue} 
        distance={10} 
      />
      
      {!frozen && (
        <spotLight 
          position={[0, 6, 2]} 
          angle={0.6} 
          penumbra={0.5} 
          intensity={2} 
          color={COLORS_GOOGLE.cream} 
          castShadow 
        />
      )}

      <Environment preset={ENVIRONMENT_PRESET as any} background={false} />
      <ContactShadows position={[0, -1.6, 0]} opacity={0.70} blur={3.5} far={4} resolution={1024} />

      <EffectComposer multisampling={4}>
        <Bloom intensity={1.3} luminanceThreshold={0.65} luminanceSmoothing={0.2} mipmapBlur />
        <Bloom intensity={0.4} luminanceThreshold={0.4} luminanceSmoothing={0.4} mipmapBlur />
        <ChromaticAberration offset={new THREE.Vector2(0.0006, 0.0006)} />
        <Vignette eskil={false} offset={0.18} darkness={0.85} />
      </EffectComposer>
    </>
  );
}
