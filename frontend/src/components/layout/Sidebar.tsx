import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Ticket, Users, BarChart3, Settings, 
  LogOut, Cpu, GitFork, FileText, ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';

export default function Sidebar() {
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Tickets', path: '/tickets', icon: <Ticket size={18} /> },
    { name: 'Customers', path: '/customers', icon: <Users size={18} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
    { name: 'AI Routing', path: '/routing', icon: <GitFork size={18} /> },
    { name: 'AI Copilot', path: '/insights', icon: <Cpu size={18} /> },
    { name: 'Reports', path: '/reports', icon: <FileText size={18} /> },
    { name: 'Settings', path: '/settings', icon: <Settings size={18} /> },
  ];

  return (
    <aside className="w-[260px] h-screen border-r border-white/[0.07] flex flex-col bg-[#08080c]/85 backdrop-blur-2xl z-40 shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.5)] relative overflow-hidden hidden md:flex">
      
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-white/[0.07] shrink-0 relative z-10">
        <Link to="/" className="flex items-center gap-3 w-full group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#6366f1] to-[#00d4aa] flex items-center justify-center text-white shadow-[0_0_15px_rgba(99,102,241,0.4)] group-hover:scale-105 transition-transform">
            <Cpu size={18} />
          </div>
          <div>
            <span className="font-heading text-sm font-black tracking-tight text-white">MedHub AI</span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d4aa] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#00d4aa]"></span>
              </span>
              <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest">Live Engine</span>
            </div>
          </div>
        </Link>
      </div>

      {/* Navigation Links */}
      <div className="flex-grow py-6 px-4 space-y-1 overflow-y-auto custom-scrollbar relative z-10">
        <div className="text-[9px] uppercase font-bold text-gray-600 tracking-wider mb-3 px-3 font-mono">Operations</div>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (location.pathname === '/' && item.path === '/dashboard');
          return (
            <Link key={item.name} to={item.path} className="relative flex items-center w-full group">
              <div
                className={`flex items-center gap-3.5 w-full px-4 py-3 rounded-xl transition-all relative z-10 ${
                  isActive ? 'text-white' : 'text-gray-400 hover:text-white hover:bg-white/[0.03]'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-gradient-to-r from-[#6366f1]/20 to-[#00d4aa]/10 border border-[#6366f1]/30 rounded-xl z-[-1] shadow-[0_0_15px_rgba(99,102,241,0.15)]"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
                {isActive && (
                   <motion.div layoutId="sidebar-active-line" className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-6 bg-[#6366f1] rounded-r-full shadow-[0_0_8px_rgba(99,102,241,0.8)]" />
                )}
                <span className={`transition-colors ${isActive ? 'text-[#6366f1]' : 'group-hover:text-white'}`}>
                  {item.icon}
                </span>
                <span className="font-medium text-xs tracking-wide">{item.name}</span>
                <ChevronRight size={12} className="ml-auto opacity-0 group-hover:opacity-30 group-hover:translate-x-0.5 transition-all text-white" />
              </div>
            </Link>
          );
        })}
      </div>

      {/* User profile footer */}
      <div className="p-4 border-t border-white/[0.07] shrink-0 bg-white/[0.01]">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-tr from-[#6366f1]/30 to-[#00d4aa]/30 border border-white/[0.1] flex items-center justify-center font-bold text-white shadow-inner text-xs">
            {(user?.name || 'A').charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[11px] font-bold text-white truncate">{user?.name || 'Admin User'}</p>
            <p className="text-[9px] text-gray-500 font-mono tracking-wider truncate mt-0.5">{user?.role || 'System Manager'}</p>
          </div>
        </div>
        <button 
          onClick={logout}
          className="flex items-center gap-3 w-full px-4 py-2.5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors group"
        >
          <LogOut size={16} className="group-hover:-translate-x-0.5 transition-transform" /> 
          <span className="font-medium text-xs">Logout Session</span>
        </button>
      </div>
    </aside>
  );
}
