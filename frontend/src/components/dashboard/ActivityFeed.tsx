import { Activity, MessageSquare, Zap, AlertCircle } from 'lucide-react';

const ActivityFeed = () => {
  const activities = [
    { id: 1, icon: <AlertCircle size={14} className="text-red-400" />, title: 'High priority ticket automatically escalated', time: '2m ago', bg: 'bg-red-500/10 border-red-500/20' },
    { id: 2, icon: <Zap size={14} className="text-primary" />, title: 'AI Copilot routed 45 tickets to Finance', time: '15m ago', bg: 'bg-primary/10 border-primary/20' },
    { id: 3, icon: <MessageSquare size={14} className="text-blue-400" />, title: 'New customer message on #TCK-2089', time: '1h ago', bg: 'bg-blue-500/10 border-blue-500/20' },
    { id: 4, icon: <Activity size={14} className="text-green-400" />, title: 'System health check completed successfully', time: '3h ago', bg: 'bg-green-500/10 border-green-500/20' },
  ];

  return (
    <div className="glass-panel p-6 h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-white font-bold text-lg">Activity Feed</h3>
          <p className="text-textMuted text-xs">Real-time system events</p>
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-4">
        {activities.map((item) => (
          <div key={item.id} className="flex gap-4 group">
            <div className="relative flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 shadow-glass ${item.bg}`}>
                {item.icon}
              </div>
              <div className="w-px h-full bg-borderDark absolute top-8 group-last:hidden"></div>
            </div>
            <div className="flex flex-col pb-4">
              <p className="text-sm text-white font-medium">{item.title}</p>
              <p className="text-xs text-textMuted mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
