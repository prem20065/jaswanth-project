import type React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface KPIStatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
  sparkline?: React.ReactNode;
}

const KPIStatCard: React.FC<KPIStatCardProps> = ({ 
  title, value, icon: Icon, trend, trendUp, colorClass = "text-[#6366f1] bg-[#6366f1]/10 border-[#6366f1]/20", sparkline 
}) => {
  return (
    <motion.div 
      whileHover={{ y: -5, borderColor: 'rgba(99, 102, 241, 0.3)', boxShadow: '0 0 25px rgba(99, 102, 241, 0.15)' }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="rounded-2xl border border-white/[0.07] bg-white/[0.02] backdrop-blur-xl p-5 flex flex-col justify-between h-[130px] relative overflow-hidden group shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
    >
      {/* Background Accent glow */}
      <div className="absolute -right-6 -top-6 w-24 h-24 bg-[#6366f1]/5 rounded-full blur-xl pointer-events-none group-hover:bg-[#6366f1]/10 transition-colors" />

      <div className="flex justify-between items-start mb-2 relative z-10">
        <span className="text-xs text-gray-400 font-medium tracking-wide">{title}</span>
        {trend && (
          <span className={`text-[10px] font-mono font-bold border px-2 py-0.5 rounded-full ${
            trendUp 
              ? 'bg-[#00d4aa]/10 border-[#00d4aa]/25 text-[#00d4aa]' 
              : 'bg-red-500/10 border-red-500/25 text-red-400'
          }`}>
            {trendUp ? '↑' : '↓'} {trend}
          </span>
        )}
      </div>

      <div className="flex items-end justify-between relative z-10 mt-auto">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl border ${colorClass} shrink-0`}>
            <Icon size={18} />
          </div>
          <span className="text-3xl font-black font-mono tracking-tight text-white">{value}</span>
        </div>
        
        {sparkline && <div className="shrink-0">{sparkline}</div>}
      </div>
    </motion.div>
  );
};

export default KPIStatCard;
