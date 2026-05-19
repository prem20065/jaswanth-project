import { motion } from 'framer-motion';

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1 bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5 rounded-2xl w-fit">
      {[0, 1, 2].map((i) => (
        <motion.div
          key={i}
          animate={{ y: [0, -4, 0] }}
          transition={{
            duration: 0.6,
            repeat: Infinity,
            delay: i * 0.15,
            ease: "easeInOut"
          }}
          className="h-1.5 w-1.5 rounded-full bg-indigo-400"
        />
      ))}
    </div>
  );
}
