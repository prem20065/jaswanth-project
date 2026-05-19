import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, CheckCircle2, Loader2, Zap } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import GlowInput from '../ui/GlowInput';
import GradientButton from '../ui/GradientButton';

interface AIRoutingPanelProps {
  ticketInput: string;
  setTicketInput: (val: string) => void;
  handleClassify: () => void;
  loading: boolean;
  showSkeleton: boolean;
  recentRouting: any;
}

export default function AIRoutingPanel({
  ticketInput, setTicketInput, handleClassify, loading, showSkeleton, recentRouting
}: AIRoutingPanelProps) {
  return (
    <div className="flex flex-col gap-6 w-full">
      <GlassCard className="p-6 flex flex-col gap-5" hoverGlow={false}>
        
        {/* Header */}
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#00d4aa]/20 text-[#6366f1] border border-[#6366f1]/20 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
              <Cpu size={20} />
            </div>
            <div>
              <h2 className="font-heading font-black text-sm text-white tracking-widest uppercase">AI Routing Engine</h2>
              <p className="text-[11px] text-gray-500 font-mono mt-0.5">GPT-4.0 Classification & Queue Manager</p>
            </div>
          </div>
          <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Active Model</div>
        </div>

        {/* Textarea */}
        <GlowInput
          label="Paste incoming customer issue details below"
          value={ticketInput}
          onChange={e => setTicketInput(e.target.value)}
          placeholder="e.g., Hi, I need to cancel my order #1092 which was double charged. Please issue a full refund to my Visa ending in 9811 immediately..."
          rows={5}
        />

        {/* Action Button */}
        <GradientButton
          onClick={handleClassify}
          disabled={loading || !ticketInput.trim()}
          className="w-full py-3.5"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Analyzing Issue...</span>
            </>
          ) : (
            <>
              <Zap size={14} />
              <span>Analyze & Route Issue</span>
            </>
          )}
        </GradientButton>

      </GlassCard>

      {/* SKELETON LOADING OR RESULTS */}
      <AnimatePresence mode="wait">
        {showSkeleton && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0 }}
            className="rounded-2xl border border-white/[0.07] bg-white/[0.01] p-6 space-y-4"
          >
            <div className="h-4 w-1/3 bg-white/5 rounded-md animate-pulse" />
            <div className="grid grid-cols-2 gap-4">
              <div className="h-14 bg-white/5 rounded-xl animate-pulse" />
              <div className="h-14 bg-white/5 rounded-xl animate-pulse" />
              <div className="h-14 bg-white/5 rounded-xl animate-pulse" />
              <div className="h-14 bg-white/5 rounded-xl animate-pulse" />
            </div>
          </motion.div>
        )}

        {recentRouting && !showSkeleton && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="rounded-2xl border border-[#6366f1]/20 bg-[#6366f1]/5 backdrop-blur-xl p-6 relative overflow-hidden"
          >
            {/* Corner blur decoration */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#6366f1]/10 rounded-full blur-2xl pointer-events-none" />
            
            <div className="flex justify-between items-center mb-6">
              <h4 className="font-heading font-black text-xs text-white tracking-widest uppercase">Routing Resolution</h4>
              <div className="flex items-center gap-1.5 text-xs text-[#00d4aa] font-mono bg-[#00d4aa]/10 border border-[#00d4aa]/20 px-2 py-0.5 rounded-full font-bold">
                <CheckCircle2 size={13} />
                Auto Routed
              </div>
            </div>

            <div className="grid grid-cols-2 gap-5">
              <div className="bg-white/[0.02] border border-white/[0.07] rounded-xl p-3.5">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Assigned Department</div>
                <div className="text-xs font-bold text-white mt-1.5">{recentRouting.category}</div>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.07] rounded-xl p-3.5">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Confidence Level</div>
                <div className="text-xs font-black text-[#00d4aa] font-mono mt-1.5">
                  {(recentRouting.confidence || 98.2).toFixed(1)}%
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.07] rounded-xl p-3.5">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Urgency Priority</div>
                <div className="mt-1.5">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold uppercase tracking-wider border ${
                    recentRouting.priority === 'Critical' || recentRouting.priority === 'High'
                      ? 'bg-red-500/10 border-red-500/25 text-red-400'
                      : 'bg-amber-500/10 border-amber-500/25 text-amber-400'
                  }`}>
                    {recentRouting.priority}
                  </span>
                </div>
              </div>
              <div className="bg-white/[0.02] border border-white/[0.07] rounded-xl p-3.5">
                <div className="text-[10px] text-gray-500 uppercase tracking-widest font-mono">Suggested Operator</div>
                <div className="text-xs font-bold text-gray-300 mt-1.5">
                  {recentRouting.suggestedAgent || 'Level 1 Finance Rep'}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
