import { useEffect, useState } from 'react';
import { MachineAction } from '../state/jackpotMachine';
import { GiantNumberCentered } from './GiantNumber';
import { IOTransform } from './IOTransform';
import { StarBurst } from './Particles/StarBurst';
import { COUNTDOWN_TIMING } from '../state/designTokens';
import { soundEngine } from '../audio/soundEngine';
import { Text } from '@react-three/drei';

export function CountdownDirector({ dispatch, state }: { dispatch: (a: MachineAction) => void, state: string }) {
  const [currentDigit, setCurrentDigit] = useState<number>(10);
  const [digitVisible, setDigitVisible] = useState(false);
  const [bursts, setBursts] = useState<{id: number, count: number, pos: [number,number,number]}[]>([]);
  const [transformActive, setTransformActive] = useState(false);
  const [finalIOActive, setFinalIOActive] = useState(false);
  const [finalJackpotVisible, setFinalJackpotVisible] = useState(false);

  useEffect(() => {
    if (state === 'idle') {
      const wait = setTimeout(() => {
        dispatch({ type: 'START_COUNTING' });
      }, 200);
      return () => clearTimeout(wait);
    }
  }, [state, dispatch]);

  useEffect(() => {
    if (state === 'counting') {
      let d = 10;
      let sequenceId = 0;
      let active = true;

      const nextDigit = () => {
        if (!active) return;
        if (d < 1) {
          dispatch({ type: 'FINAL_SPIN' });
          return;
        }
        setCurrentDigit(d);
        setDigitVisible(true);
        soundEngine.playTick();

        setTimeout(() => {
          if (!active) return;
          setBursts(b => [...b, { id: sequenceId++, count: 40, pos: [0, 1.5, 1.0] }]);
          setDigitVisible(false);
          
          setTimeout(() => {
            d--;
            nextDigit();
          }, COUNTDOWN_TIMING.GAP_BETWEEN_DIGITS_MS + 300);
        }, COUNTDOWN_TIMING.PER_DIGIT_MS);
      };

      nextDigit();
      return () => { active = false; };
    }
  }, [state, dispatch]);

  useEffect(() => {
    if (state === 'finalSpin') {
      const timer = setTimeout(() => {
        dispatch({ type: 'FINAL_JACKPOT' });
      }, COUNTDOWN_TIMING.FINAL_SPIN_MS);
      return () => clearTimeout(timer);
    }
  }, [state, dispatch]);

  useEffect(() => {
    if (state === 'finalJackpot') {
      soundEngine.playFinalChord();
      setFinalJackpotVisible(true);
      const timer = setTimeout(() => {
        setFinalJackpotVisible(false);
        dispatch({ type: 'TRANSFORM' });
      }, COUNTDOWN_TIMING.FINAL_JACKPOT_HOLD_MS);
      return () => clearTimeout(timer);
    }
  }, [state, dispatch]);

  useEffect(() => {
    if (state === 'transforming') {
      setTransformActive(true);
      const timer = setTimeout(() => {
        dispatch({ type: 'FREEZE' });
      }, COUNTDOWN_TIMING.TRANSFORM_MS);
      return () => clearTimeout(timer);
    }
  }, [state, dispatch]);

  useEffect(() => {
    if (state === 'frozenIO') {
       setFinalIOActive(true);
       setBursts(b => [...b, { id: 999, count: 250, pos: [0, 1.5, 1.0] }]);
    }
  }, [state]);

  return (
    <>
      {state === 'counting' && (
         <GiantNumberCentered digit={currentDigit} visible={digitVisible} />
      )}
      
      {finalJackpotVisible && (
         <GiantNumberCentered digit={10} visible={true} />
      )}

      {transformActive && (
         <IOTransform onComplete={() => {}} />
      )}

      {finalIOActive && (
         <group>
           <Text fontSize={0.14} color="#fff2c8" position={[0, 0.5, 1.55]}>
             MAY 19, 2026 — io.google
           </Text>
           <pointLight position={[0, 1.5, 2.0]} intensity={2.0} color="#ffc233" distance={5} />
         </group>
      )}

      {bursts.map(b => (
         <StarBurst key={b.id} count={b.count} position={b.pos} duration={b.count > 100 ? 1000 : 300} />
      ))}
    </>
  );
}
