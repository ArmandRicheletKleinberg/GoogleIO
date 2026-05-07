import { motion } from 'framer-motion';
import { AppMode } from '../utils/urlParams';
import { SOCIAL_HANDLE } from '../state/designTokens';

export function HUD({ mode }: { mode: AppMode }) {
  if (mode === 'exhibit') return null;

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden text-white font-mono z-10 p-6 flex flex-col justify-between">
      <div className="flex justify-between items-start">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 1 }}
          className="text-sm tracking-widest opacity-60 flex flex-col gap-1"
        >
          <span>I/O '26</span>
          {mode === 'interactive' && <span>INTERACTIVE</span>}
        </motion.div>
        
        {mode === 'interactive' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm tracking-widest pointer-events-auto cursor-pointer flex items-center justify-center p-2 border border-white/20 rounded hover:bg-white/10 transition-colors"
            onClick={() => {
              // Quick mute toggle can go here if needed, but not strictly asked
            }}
          >
            SOUND
          </motion.div>
        )}
      </div>

      <div className="flex justify-between items-end">
        <div>
          {mode === 'interactive' && (
             <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 2, repeat: Infinity, repeatType: 'reverse', duration: 1.5 }}
               className="text-xs uppercase tracking-[0.2em] opacity-80"
             >
               Pull the lever
             </motion.div>
          )}
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 1.5 }}
          className="text-xs"
        >
          {SOCIAL_HANDLE}
        </motion.div>
      </div>
    </div>
  );
}
