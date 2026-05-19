import type React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export default function GlassCard({ children, className = '', hoverGlow = true }: GlassCardProps) {
  return (
    <motion.div
      whileHover={hoverGlow ? { 
        y: -4, 
        borderColor: 'rgba(99, 102, 241, 0.3)',
        boxShadow: '0 0 25px rgba(99, 102, 241, 0.15)'
      } : {}}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden transition-colors ${className}`}
    >
      {children}
    </motion.div>
  );
}
