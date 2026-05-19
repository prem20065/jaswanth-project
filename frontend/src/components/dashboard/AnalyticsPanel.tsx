import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#8b5cf6', '#ec4899', '#10b981', '#f59e0b'];

export const AnalyticsPanel = ({ trendData, stats }: { trendData: any[], stats: any }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-full">
      <div className="lg:col-span-2 glass-panel p-6 flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-white font-bold text-lg">Ticket Volume Trends</h3>
            <p className="text-textMuted text-xs">7-day ingestion velocity</p>
          </div>
        </div>
        <div className="w-full flex-1 -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="colorVolume" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
              <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px' }} />
              <Area type="monotone" dataKey="tickets" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorVolume)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="lg:col-span-1 glass-panel p-6 flex flex-col">
        <div>
          <h3 className="text-white font-bold text-lg">Intent Distribution</h3>
          <p className="text-textMuted text-xs mb-4">AI predicted categories</p>
        </div>
        <div className="flex-1 flex justify-center items-center relative min-h-[200px]">
          {stats?.categories?.length > 0 ? (
            <div className="w-full h-full absolute inset-0">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip contentStyle={{ backgroundColor: '#0a0a0a', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} itemStyle={{ color: '#fff' }} />
                  <Pie data={stats.categories.map((c: any) => ({ name: c._id, value: c.count }))} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value" stroke="none">
                    {stats.categories.map((_: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          ) : <p className="text-textMuted text-sm text-center">Awaiting telemetry data...</p>}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {stats?.categories?.map((c: any, i: number) => (
             <div key={c._id} className="flex items-center gap-2 text-xs text-white">
               <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
               <span className="truncate">{c._id}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPanel;
