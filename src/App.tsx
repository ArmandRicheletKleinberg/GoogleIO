/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { HUD } from './ui/HUD';
import { useJackpotMachine } from './state/jackpotMachine';
import { Stage } from './scene/Stage';
import { Cabinet } from './scene/Cabinet';
import { ReelBay } from './scene/ReelBay';
import { Lever } from './scene/Lever';
import { CountdownDirector } from './scene/CountdownDirector';
import { soundEngine } from './audio/soundEngine';
import { BackdropGlow } from './scene/BackdropGlow';
import { AmbientParticles } from './scene/AmbientParticles';
import { InteractiveDirector } from './scene/InteractiveDirector';

import { ResponsiveCamera } from './scene/ResponsiveCamera';

export default function App() {
  const [ctx, dispatch] = useJackpotMachine();
  const [init, setInit] = useState(false);

  useEffect(() => {
    soundEngine.init();
    if (ctx.mode === 'countdown') {
      soundEngine.setMuted(true);
    }
    setInit(true);
  }, [ctx.mode]);

  return (
    <div className="w-screen h-screen bg-black overflow-hidden relative" onPointerDown={() => {
      if (ctx.mode === 'interactive') {
         soundEngine.init();
      }
    }}>
      <HUD mode={ctx.mode} />
      
      {init && (
        <Canvas
          shadows
          dpr={[1, 2]}
          gl={{
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.15,
            outputColorSpace: THREE.SRGBColorSpace,
          }}
          camera={{ position: [0, 1.5, 9.0], fov: 32, near: 0.1, far: 50 }}
        >
          <ResponsiveCamera />
          <Stage frozen={ctx.state === 'frozenIO'} />
          
          <BackdropGlow isCelebrating={ctx.state === 'celebrating' || ctx.state === 'transforming' || ctx.state === 'frozenIO' || ctx.state === 'finalJackpot'} />
          <AmbientParticles />

          <Cabinet mode={ctx.mode} isJackpot={ctx.state === 'finalJackpot' || ctx.state === 'celebrating'} />
          
          <ReelBay 
            spinning={ctx.state === 'spinning' || ctx.state === 'counting' || ctx.state === 'finalSpin'} 
            targetSymbol={ctx.targetSymbol}
            visible={ctx.state !== 'frozenIO'}
          />

          <Lever 
            onPull={() => {
              const targetSymbol = ctx.mode === 'interactive' ? Math.floor(Math.random() * 4) : 9;
              dispatch({ type: 'PULL', payload: { targetSymbol } });
            }} 
            idleFlag={ctx.state === 'idle'}
            autoPull={ctx.mode === 'countdown' && ctx.state === 'idle'} 
          />

          {ctx.mode === 'countdown' && (
            <CountdownDirector dispatch={dispatch} state={ctx.state} />
          )}

          {ctx.mode !== 'countdown' && (
             <InteractiveDirector dispatch={dispatch} state={ctx.state} />
          )}

        </Canvas>
      )}
    </div>
  );
}
