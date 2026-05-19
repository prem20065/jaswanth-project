import type React from 'react';
import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  trendUp?: boolean;
  colorClass?: string;
  badgeText?: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon: Icon, trend, trendUp, colorClass = "text-white bg-white/5 border-white/10", badgeText }) => {
  return (
    <motion.div 
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="glass-panel p-6 flex flex-col justify-between group h-full relative"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2.5 rounded-xl border ${colorClass} transition-colors duration-300`}>
          <Icon size={20} />
        </div>
        {badgeText && (
          <span className="text-[10px] font-bold text-red-400 bg-red-500/10 px-2 py-1 rounded-full uppercase tracking-wider border border-red-500/20">
            {badgeText}
          </span>
        )}
      </div>
      <div>
        <h3 className="text-textMuted text-sm font-medium mb-1">{title}</h3>
        <div className="flex items-end gap-3">
          <p className="text-4xl font-bold text-white tracking-tight">{value}</p>
          {trend && (
            <span className={`text-xs font-semibold mb-1.5 ${trendUp ? 'text-green-400' : 'text-red-400'}`}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
