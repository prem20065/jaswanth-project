import { Cpu, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface AIInsightsProps {
  ticket: string;
  setTicket: (val: string) => void;
  handleClassify: () => void;
  loading: boolean;
  recentTicket: any;
}

const AIInsights = ({ ticket, setTicket, handleClassify, loading, recentTicket }: AIInsightsProps) => {
  return (
    <div className="glass-panel p-6 relative flex flex-col h-full">
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-[60px] -z-10 pointer-events-none" />
      
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 text-primary border border-primary/20 shadow-neon">
            <Cpu size={20} />
          </div>
          <div>
            <h2 className="text-white font-bold text-lg">AI Copilot</h2>
            <p className="text-textMuted text-xs">Test routing engine</p>
          </div>
        </div>
      </div>
      
      <div className="flex-1 mb-4 relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-500"></div>
        <textarea
          className="relative w-full h-full min-h-[140px] p-4 rounded-xl bg-[#0a0a0a] border border-white/10 focus:border-primary/50 focus:ring-1 focus:ring-primary/50 outline-none transition-all resize-none text-white text-sm placeholder-gray-600"
          placeholder="Paste customer issue here..."
          value={ticket}
          onChange={(e) => setTicket(e.target.value)}
        />
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleClassify}
        disabled={loading}
        className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white px-4 py-3.5 rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2 shadow-neon"
      >
        {loading ? <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : 'Analyze & Route'}
      </motion.button>

      <AnimatePresence>
        {recentTicket && (
          <motion.div 
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto', marginTop: 16 }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="p-5 rounded-xl bg-[#111] border border-borderDark shadow-inner">
              <h3 className="text-xs font-bold mb-4 text-green-400 flex items-center gap-2 uppercase tracking-wider">
                <CheckCircle2 size={16} /> Analysis Complete
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] text-textMuted uppercase font-semibold mb-1">Intent Category</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-medium text-xs text-white w-fit">
                    {recentTicket.category}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-textMuted uppercase font-semibold mb-1">Urgency Level</span>
                  <span className={`px-3 py-1.5 rounded-lg border font-medium text-xs w-fit ${
                    recentTicket.priority === 'High' ? 'bg-red-500/10 border-red-500/30 text-red-400' : 
                    recentTicket.priority === 'Medium' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' : 'bg-green-500/10 border-green-500/30 text-green-400'
                  }`}>
                    {recentTicket.priority} Priority
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AIInsights;
