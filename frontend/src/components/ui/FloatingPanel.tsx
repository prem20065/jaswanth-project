import type React from 'react';
import { motion } from 'framer-motion';

interface FloatingPanelProps {
  children: React.ReactNode;
  isOpen: boolean;
  onClose?: () => void;
  className?: string;
}

export default function FloatingPanel({ children, isOpen, className = '' }: FloatingPanelProps) {
  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 15 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 15 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      className={`fixed bottom-6 right-6 z-40 w-96 rounded-2xl border border-white/[0.07] bg-[#08080c]/95 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] overflow-hidden ${className}`}
    >
      {children}
    </motion.div>
  );
}
