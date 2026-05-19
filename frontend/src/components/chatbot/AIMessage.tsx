import { Cpu } from 'lucide-react';

interface AIMessageProps {
  content: string;
}

export default function AIMessage({ content }: AIMessageProps) {
  return (
    <div className="flex gap-3 items-start">
      <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#00d4aa] flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(99,102,241,0.3)]">
        <Cpu size={14} className="text-white" />
      </div>
      <div className="flex-1 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 py-3 text-xs text-gray-300 leading-relaxed font-sans max-w-[85%]">
        {content}
      </div>
    </div>
  );
}
