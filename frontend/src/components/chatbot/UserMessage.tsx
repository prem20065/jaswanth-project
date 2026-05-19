interface UserMessageProps {
  content: string;
}

export default function UserMessage({ content }: UserMessageProps) {
  return (
    <div className="flex gap-3 justify-end items-start">
      <div className="bg-[#6366f1]/10 border border-[#6366f1]/20 rounded-2xl px-4 py-3 text-xs text-white leading-relaxed font-sans max-w-[85%]">
        {content}
      </div>
      <div className="h-7 w-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 text-[10px] font-bold text-gray-400">
        U
      </div>
    </div>
  );
}
