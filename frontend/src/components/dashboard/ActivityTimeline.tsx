import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Zap, Clock, CheckCircle2 } from 'lucide-react';
import GlassCard from '../ui/GlassCard';

interface EventItem {
  id: string;
  type: 'escalation' | 'routing' | 'message' | 'health';
  title: string;
  time: string;
}

interface ActivityTimelineProps {
  events: EventItem[];
}

export default function ActivityTimeline({ events }: ActivityTimelineProps) {
  return (
    <GlassCard className="p-6 h-full flex flex-col justify-between" hoverGlow={false}>
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/[0.07] pb-4 mb-4 shrink-0">
        <div>
          <h3 className="font-heading font-black text-sm text-white tracking-widest uppercase">Live Activity Feed</h3>
          <p className="text-[11px] text-gray-500 font-mono mt-0.5">Real-time telemetric system stream</p>
        </div>
        <div className="flex items-center gap-1.5 bg-red-500/10 border border-red-500/25 px-2.5 py-1 rounded-full shadow-[0_0_10px_rgba(239,68,68,0.1)]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
          </span>
          <span className="text-[9px] font-mono text-red-400 font-bold uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Timeline items list */}
      <div className="flex-1 overflow-y-auto max-h-[300px] custom-scrollbar pr-1 space-y-3.5">
        <AnimatePresence initial={false}>
          {events.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="flex gap-3.5 p-3 rounded-xl border border-transparent hover:border-white/[0.05] hover:bg-white/[0.02] transition-all group cursor-default"
            >
              {/* Event icon box */}
              <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 border ${
                event.type === 'escalation' ? 'bg-red-500/10 border-red-500/25 text-red-400' :
                event.type === 'routing' ? 'bg-[#6366f1]/10 border-[#6366f1]/25 text-[#6366f1]' :
                event.type === 'message' ? 'bg-[#00d4aa]/10 border-[#00d4aa]/25 text-[#00d4aa]' :
                'bg-gray-500/10 border-gray-500/25 text-gray-400'
              }`}>
                {event.type === 'escalation' && <ShieldAlert size={14} />}
                {event.type === 'routing' && <Zap size={14} />}
                {event.type === 'message' && <Clock size={14} />}
                {event.type === 'health' && <CheckCircle2 size={14} />}
              </div>

              {/* Description & Relative Time */}
              <div className="flex-grow min-w-0">
                <p className="text-xs text-gray-300 leading-normal font-mono group-hover:text-white transition-colors">{event.title}</p>
                <span className="text-[9px] text-gray-500 font-mono mt-1 block">{event.time}</span>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

    </GlassCard>
  );
}
