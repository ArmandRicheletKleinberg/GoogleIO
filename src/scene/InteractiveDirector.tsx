import { useEffect } from 'react';
import { MachineAction } from '../state/jackpotMachine';

export function InteractiveDirector({ dispatch, state }: { dispatch: (a: MachineAction) => void, state: string }) {
  useEffect(() => {
    if (state === 'spinning') {
      const timer = setTimeout(() => {
        dispatch({ type: 'STOP_SPIN' });
      }, 2000); // spin for 2 seconds
      return () => clearTimeout(timer);
    }
    if (state === 'celebrating') {
      const timer = setTimeout(() => {
        dispatch({ type: 'RESET' });
      }, 3000); // celebrate for 3 seconds, then reset
      return () => clearTimeout(timer);
    }
  }, [state, dispatch]);

  return <></>;
}
