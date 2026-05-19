import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';
import GlassCard from '../ui/GlassCard';

const COLORS = ['#6366f1', '#00d4aa', '#f59e0b', '#ec4899'];

interface AnalyticsGridProps {
  trendData?: any[];
  stats?: any;
}

const defaultTrendData = [
  { name: 'Mon', tickets: 120 }, 
  { name: 'Tue', tickets: 190 }, 
  { name: 'Wed', tickets: 150 },
  { name: 'Thu', tickets: 220 }, 
  { name: 'Fri', tickets: 300 }, 
  { name: 'Sat', tickets: 100 }, 
  { name: 'Sun', tickets: 80 }
];

export default function AnalyticsGrid({ trendData = defaultTrendData, stats }: AnalyticsGridProps) {
  // Ensure we have a default category distribution for beautiful charts if backend returns empty
  const categories = stats?.categories?.length > 0 
    ? stats.categories.map((c: any) => ({ name: c._id, value: c.count }))
    : [
        { name: 'Billing', value: 420 },
        { name: 'Tech Support', value: 380 },
        { name: 'Account Access', value: 240 },
        { name: 'General Support', value: 180 },
      ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-10 gap-6 w-full">
      {/* Chart: Ticket Volume Trends */}
      <div className="lg:col-span-6 h-[340px]">
        <GlassCard className="p-6 h-full flex flex-col justify-between" hoverGlow={false}>
          <div className="flex justify-between items-center mb-4">
            <div>
              <h3 className="font-heading font-black text-sm text-white tracking-widest uppercase">Ticket Volume trends</h3>
              <p className="text-[11px] text-gray-500 font-mono mt-0.5">Ingestion telemetry over previous 7 days</p>
            </div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#00d4aa] bg-[#00d4aa]/10 border border-[#00d4aa]/25 px-2 py-0.5 rounded-full">
              Stable Load
            </div>
          </div>

          <div className="flex-1 w-full -ml-6">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#4b5563" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dy={10}
                  className="font-mono"
                />
                <YAxis 
                  stroke="#4b5563" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false} 
                  dx={-10}
                  className="font-mono"
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#0c0c12', 
                    borderColor: 'rgba(255,255,255,0.08)', 
                    borderRadius: '12px',
                    fontSize: '12px',
                    color: '#fff'
                  }} 
                  itemStyle={{ color: '#fff' }}
                  labelStyle={{ color: '#9ca3af', fontFamily: 'monospace' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="tickets" 
                  stroke="#6366f1" 
                  strokeWidth={2.5} 
                  fillOpacity={1} 
                  fill="url(#colorVolume)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Chart: Intent Distribution */}
      <div className="lg:col-span-4 h-[340px]">
        <GlassCard className="p-6 h-full flex flex-col justify-between" hoverGlow={false}>
          <div>
            <h3 className="font-heading font-black text-sm text-white tracking-widest uppercase">Intent Distribution</h3>
            <p className="text-[11px] text-gray-500 font-mono mt-0.5">Classification predictions by category</p>
          </div>

          <div className="flex-1 flex justify-center items-center relative min-h-[160px]">
            <div className="w-full h-full absolute inset-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#0c0c12', 
                      borderColor: 'rgba(255,255,255,0.08)', 
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#fff'
                    }} 
                    itemStyle={{ color: '#fff' }}
                  />
                  <Pie 
                    data={categories} 
                    innerRadius={55} 
                    outerRadius={75} 
                    paddingAngle={4} 
                    dataKey="value" 
                    stroke="none"
                  >
                    {categories.map((_: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Center label */}
            <div className="absolute text-center flex flex-col items-center">
              <span className="text-[10px] text-gray-500 uppercase font-mono tracking-widest">Total Pred</span>
              <span className="text-xl font-bold font-mono text-white">
                {categories.reduce((acc: number, curr: any) => acc + curr.value, 0)}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-white/[0.04]">
            {categories.map((c: any, i: number) => (
              <div key={c.name} className="flex items-center gap-2 text-[10px] text-gray-300 font-mono">
                <div className="w-2 h-2 rounded-sm shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                <span className="truncate max-w-[80px]">{c.name}</span>
                <span className="text-gray-500 ml-auto">{c.value}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
