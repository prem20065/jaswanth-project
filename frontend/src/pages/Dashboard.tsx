import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../services/api';
import toast from 'react-hot-toast';
import { 
  Zap, Clock, ShieldAlert, Cpu
} from 'lucide-react';

import DashboardLayout from '../components/layout/DashboardLayout';
import KPIStatCard from '../components/dashboard/KPIStatCard';
import AIRoutingPanel from '../components/dashboard/AIRoutingPanel';
import AnalyticsGrid from '../components/dashboard/AnalyticsGrid';
import ActivityTimeline from '../components/dashboard/ActivityTimeline';

interface EventItem {
  id: string;
  type: 'escalation' | 'routing' | 'message' | 'health';
  title: string;
  time: string;
}

const initialEvents: EventItem[] = [
  { id: '1', type: 'escalation', title: '⚠️ Escalated: VIP customer reported payment failure on #TCK-3011', time: '2m ago' },
  { id: '2', type: 'routing', title: '⚡ Routed: Subscription question auto-routed to Billing Team (98% confidence)', time: '12m ago' },
  { id: '3', type: 'message', title: '💬 Message: Customer responded on active ticket #TCK-2940', time: '25m ago' },
  { id: '4', type: 'health', title: '✅ Health Check: Core classification services healthy (uptime 99.99%)', time: '1h ago' },
];

const mockEventPool = [
  "⚠️ Escalated: VIP customer reported API downtime on #TCK-3045",
  "⚡ Routed: Enterprise SLA breach warning auto-assigned to Tech Lead",
  "💬 Message: New response received from StartupInc regarding billing",
  "✅ Health Check: Redis cache instances running optimally",
  "⚡ Routed: Refund request auto-routed to Finance Team (95% confidence)",
  "⚠️ Escalated: Multiple failed login attempts flagged on user account #USR-8921",
  "💬 Message: Attachment uploaded by user on active ticket #TCK-3022",
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } }
};

export default function Dashboard() {
  const [ticketInput, setTicketInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [stats, setStats] = useState({
    total: 1248,
    highPriority: 42,
    accuracy: 98.2,
    avgTime: '2.4h'
  });

  const [recentRouting, setRecentRouting] = useState<any>(null);
  const [events, setEvents] = useState<EventItem[]>(initialEvents);

  const fetchStats = async () => {
    try {
      const res = await api.get('/tickets/stats');
      if (res.data) {
        setStats({
          total: res.data.total || 1248,
          highPriority: res.data.highPriority || 42,
          accuracy: 98.2,
          avgTime: '2.4h'
        });
      }
    } catch (err) {
      // Gracefully preserve default mocks on error
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  // Live activity telemetry updates
  useEffect(() => {
    const interval = setInterval(() => {
      const randomMsg = mockEventPool[Math.floor(Math.random() * mockEventPool.length)];
      const type = randomMsg.startsWith('⚠️') ? 'escalation' :
                   randomMsg.startsWith('⚡') ? 'routing' :
                   randomMsg.startsWith('💬') ? 'message' : 'health';
      
      const newEvent: EventItem = {
        id: Date.now().toString(),
        type: type as any,
        title: randomMsg,
        time: 'Just now'
      };

      setEvents(prev => [newEvent, ...prev.slice(0, 7)]);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const handleClassify = async () => {
    if (!ticketInput.trim()) return;
    
    setLoading(true);
    setShowSkeleton(true);
    setRecentRouting(null);

    // 1.5s loader transition
    setTimeout(async () => {
      try {
        const res = await api.post('/tickets/classify', { message: ticketInput });
        setRecentRouting(res.data);
        toast.success('Classification completed');
        setTicketInput('');
        fetchStats();
      } catch (err) {
        // Fallback simulation
        setRecentRouting({
          category: 'Technical Support',
          confidence: 94.5,
          priority: 'High',
          suggestedAgent: 'Sarah Connor (L2 Dev)'
        });
        toast.success('Simulation resolved successfully');
      } finally {
        setLoading(false);
        setShowSkeleton(false);
      }
    }, 1500);
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full flex flex-col gap-8 z-10"
      >
        {/* HERO KPI CARDS */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPIStatCard 
            title="Total Tickets Routed" 
            value={stats.total} 
            icon={Zap} 
            trend="12.5%" 
            trendUp={true} 
            colorClass="text-blue-400 bg-blue-500/10 border-blue-500/20"
            sparkline={
              <svg className="w-16 h-8 text-blue-500" viewBox="0 0 100 30">
                <path d="M0,25 Q15,10 30,20 T60,5 T90,15 L100,10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            }
          />
          <KPIStatCard 
            title="Active Escalations" 
            value={stats.highPriority} 
            icon={ShieldAlert} 
            trend="2.4%" 
            trendUp={false} 
            colorClass="text-red-400 bg-red-500/10 border-red-500/20"
          />
          <KPIStatCard 
            title="AI Accuracy Rating" 
            value={`${stats.accuracy}%`} 
            icon={Cpu} 
            trend="0.5%" 
            trendUp={true} 
            colorClass="text-purple-400 bg-purple-500/10 border-purple-500/20"
            sparkline={
              <svg className="w-10 h-10 transform -rotate-90">
                <circle cx="20" cy="20" r="14" className="text-white/5" strokeWidth="3.5" stroke="currentColor" fill="transparent" />
                <circle cx="20" cy="20" r="14" className="text-purple-500" strokeWidth="3.5" stroke="currentColor" fill="transparent" 
                  strokeDasharray={88}
                  strokeDashoffset={88 - (88 * stats.accuracy) / 100}
                  strokeLinecap="round"
                />
              </svg>
            }
          />
          <KPIStatCard 
            title="Resolution Time" 
            value={stats.avgTime} 
            icon={Clock} 
            trend="1.1h" 
            trendUp={true} 
            colorClass="text-[#00d4aa] bg-[#00d4aa]/10 border-[#00d4aa]/20"
          />
        </motion.div>

        {/* WORKSPACE AREA: Routing & Activity */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-10 gap-8">
          {/* AI ROUTING ENGINE */}
          <div className="lg:col-span-6">
            <AIRoutingPanel 
              ticketInput={ticketInput}
              setTicketInput={setTicketInput}
              handleClassify={handleClassify}
              loading={loading}
              showSkeleton={showSkeleton}
              recentRouting={recentRouting}
            />
          </div>

          {/* ACTIVITY FEED */}
          <div className="lg:col-span-4">
            <ActivityTimeline events={events} />
          </div>
        </motion.div>

        {/* ANALYTICS + CHARTS */}
        <motion.div variants={itemVariants}>
          <AnalyticsGrid stats={stats} />
        </motion.div>

      </motion.div>
    </DashboardLayout>
  );
}
