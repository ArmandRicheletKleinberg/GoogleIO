import { useReducer } from 'react';
import { getMode, AppMode } from '../utils/urlParams';

export type MachineState = 
  | 'idle' 
  | 'spinning' 
  | 'celebrating' 
  | 'cooldown' 
  | 'counting' 
  | 'finalSpin' 
  | 'finalJackpot' 
  | 'transforming' 
  | 'frozenIO';

export type MachineAction = 
  | { type: 'PULL'; payload?: { targetSymbol: number } }
  | { type: 'STOP_SPIN' }
  | { type: 'COOLDOWN' }
  | { type: 'RESET' }
  | { type: 'START_COUNTING' }
  | { type: 'FINAL_SPIN' }
  | { type: 'FINAL_JACKPOT' }
  | { type: 'TRANSFORM' }
  | { type: 'FREEZE' };

export interface MachineContext {
  state: MachineState;
  mode: AppMode;
  targetSymbol: number;
}

const initialState: MachineContext = {
  state: 'idle',
  mode: getMode(),
  targetSymbol: 9, 
};

function reducer(ctx: MachineContext, action: MachineAction): MachineContext {
  switch (action.type) {
    case 'PULL':
      if (ctx.state !== 'idle') return ctx;
      return { ...ctx, state: 'spinning', targetSymbol: action.payload?.targetSymbol ?? ctx.targetSymbol };
    case 'STOP_SPIN':
      return { ...ctx, state: 'celebrating' };
    case 'COOLDOWN':
      return { ...ctx, state: 'cooldown' };
    case 'RESET':
      return { ...ctx, state: 'idle' };
    case 'START_COUNTING':
      return { ...ctx, state: 'counting' };
    case 'FINAL_SPIN':
      return { ...ctx, state: 'finalSpin', targetSymbol: 10 };
    case 'FINAL_JACKPOT':
      return { ...ctx, state: 'finalJackpot' };
    case 'TRANSFORM':
      return { ...ctx, state: 'transforming' };
    case 'FREEZE':
      return { ...ctx, state: 'frozenIO' };
    default:
      return ctx;
  }
}

export function useJackpotMachine() {
  return useReducer(reducer, initialState);
}
