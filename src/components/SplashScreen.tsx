import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';

export default function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const letters = "SALESNEXUS".split("");

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0A0A0A] overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Background Ambience */}
      <motion.div 
        className="absolute inset-0 opacity-20"
        initial={{ scale: 1.2, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.2 }}
        transition={{ duration: 4 }}
        style={{
          background: 'radial-gradient(circle at center, #3b82f6 0%, transparent 70%)'
        }}
      />

      {/* 3D Animated Logo */}
      <motion.div 
        className="relative mb-8"
        initial={{ rotateY: 90, scale: 0, opacity: 0 }}
        animate={{ rotateY: 0, scale: 1, opacity: 1 }}
        transition={{ 
          duration: 1.5, 
          ease: "easeOut",
          delay: 0.5
        }}
      >
        <div className="bg-[#1A1A1A] p-6 rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(59,130,246,0.3)]">
          <TrendingUp size={64} className="text-white" />
        </div>
        
        {/* Glow Ring */}
        <motion.div 
           className="absolute inset-0 rounded-3xl border-2 border-blue-500/50"
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1.5, opacity: 0 }}
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>

      {/* Staggered Title Reveal */}
      <div className="flex gap-1">
        {letters.map((char, i) => (
          <motion.span
            key={i}
            className="text-5xl md:text-7xl font-black text-white tracking-tighter"
            initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
            animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
            transition={{
              duration: 0.8,
              delay: 1 + (i * 0.1),
              ease: "easeOut"
            }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      <motion.div
        className="mt-6 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
      >
        <div className="flex items-center gap-2">
           <div className="h-[1px] w-12 bg-white/20" />
           <span className="text-blue-400 text-xs font-bold tracking-[0.3em] uppercase">Intelligence Platform</span>
           <div className="h-[1px] w-12 bg-white/20" />
        </div>

        {/* Cinematic Progress Bar */}
        <div className="w-48 h-0.5 bg-white/10 rounded-full mt-4 overflow-hidden">
          <motion.div 
            className="h-full bg-blue-500"
            initial={{ width: 0 }}
            animate={{ width: "100%" }}
            transition={{ duration: 3, delay: 2, ease: "easeInOut" }}
            onAnimationComplete={onComplete}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
