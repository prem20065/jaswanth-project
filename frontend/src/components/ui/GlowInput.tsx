import React from 'react';

interface GlowInputProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  className?: string;
}

export default function GlowInput({ label, className = '', ...props }: GlowInputProps) {
  return (
    <div className="flex flex-col gap-1.5 w-full">
      {label && <label className="text-xs text-gray-400 font-mono tracking-wider uppercase">{label}</label>}
      <textarea
        {...props}
        className={`w-full rounded-xl bg-black/40 border border-white/[0.07] px-4 py-3.5 text-sm text-gray-300 font-mono placeholder-gray-600 focus:outline-none focus:border-[#6366f1]/50 focus:shadow-[0_0_20px_rgba(99,102,241,0.15)] transition-all resize-none ${className}`}
      />
    </div>
  );
}
