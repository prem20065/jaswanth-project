import { Search, Filter, MoreHorizontal } from 'lucide-react';
import { motion } from 'framer-motion';

const TicketTable = () => {
  const tickets = [
    { id: 'TCK-2091', customer: 'Acme Corp', subject: 'API Rate Limits Exceeded', status: 'Open', priority: 'High', time: '10m ago' },
    { id: 'TCK-2092', customer: 'GlobalTech', subject: 'Invoice #44092 discrepancy', status: 'In Progress', priority: 'Medium', time: '1h ago' },
    { id: 'TCK-2093', customer: 'StartupInc', subject: 'How to add team members?', status: 'Resolved', priority: 'Low', time: '3h ago' },
    { id: 'TCK-2094', customer: 'DevStudios', subject: 'Webhook signature validation failing', status: 'Open', priority: 'High', time: '5h ago' },
    { id: 'TCK-2095', customer: 'NexusWeb', subject: 'Payment gateway integration error', status: 'Open', priority: 'Critical', time: '6h ago' },
  ];

  return (
    <div className="bg-[#0a0a0a]/80 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.5)] border border-white/10 flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-black/20">
        <div>
          <h3 className="text-white font-bold text-xl tracking-wide">Active CRM Tickets</h3>
          <p className="text-gray-400 text-sm mt-1">Manage and route incoming customer inquiries</p>
        </div>
        <div className="flex gap-3">
          <div className="flex items-center bg-[#030303] border border-white/10 rounded-xl px-4 py-2 focus-within:border-purple-500/50 focus-within:shadow-[0_0_15px_rgba(147,51,234,0.2)] transition-all">
            <Search size={16} className="text-gray-500 mr-2" />
            <input type="text" placeholder="Search CRM records..." className="bg-transparent border-none outline-none text-sm text-white w-48 placeholder-gray-600" />
          </div>
          <button className="bg-[#030303] border border-white/10 p-2.5 rounded-xl text-gray-400 hover:text-white hover:border-white/30 transition-all shadow-sm hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]">
            <Filter size={18} />
          </button>
        </div>
      </div>
      
      <div className="w-full overflow-x-auto flex-1">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#050505]/80 text-gray-500 text-xs uppercase font-bold border-b border-white/10 tracking-wider">
            <tr>
              <th className="px-6 py-4">Ticket Details</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Priority</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-transparent">
            {tickets.map((t, i) => (
              <motion.tr 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ delay: i * 0.05 }}
                key={t.id} 
                className="hover:bg-white/[0.04] transition-colors group cursor-pointer"
              >
                <td className="px-6 py-5">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-white font-bold text-sm group-hover:text-purple-400 transition-colors">{t.subject}</span>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <span className="font-mono text-purple-400/80 bg-purple-500/10 px-1.5 py-0.5 rounded">{t.id}</span>
                      <span>•</span>
                      <span className="text-gray-300 font-medium">{t.customer}</span>
                      <span>•</span>
                      <span>{t.time}</span>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border shadow-sm ${
                    t.status === 'Open' ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.15)]' : 
                    t.status === 'In Progress' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]' : 
                    'bg-green-500/10 border-green-500/30 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.15)]'
                  }`}>
                    {t.status}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border shadow-sm ${
                    t.priority === 'Critical' ? 'bg-fuchsia-500/10 border-fuchsia-500/30 text-fuchsia-400 shadow-[0_0_10px_rgba(217,70,239,0.15)]' :
                    t.priority === 'High' ? 'bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.15)]' : 
                    t.priority === 'Medium' ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.15)]' : 
                    'bg-gray-500/10 border-gray-500/30 text-gray-300'
                  }`}>
                    {t.priority}
                  </span>
                </td>
                <td className="px-6 py-5 text-right">
                  <button className="text-gray-500 hover:text-white hover:bg-white/10 p-2 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                    <MoreHorizontal size={18} />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TicketTable;
