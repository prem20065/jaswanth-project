import { Search, Bell, Moon, Sun, ChevronDown, Plus, Cpu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';

export default function TopNavbar() {
  const { user } = useAuth();
  const location = useLocation();
  const [darkTheme, setDarkTheme] = useState(true);
  const [workspace, setWorkspace] = useState('Prod Environment');
  const [showWorkspaceMenu, setShowWorkspaceMenu] = useState(false);

  const pathParts = location.pathname.split('/').filter(Boolean);
  const currentPage = pathParts.length > 0 ? pathParts[0].charAt(0).toUpperCase() + pathParts[0].slice(1) : 'Dashboard';

  return (
    <header className="h-16 border-b border-white/[0.07] flex items-center px-6 md:px-8 justify-between sticky top-0 bg-[#06060a]/80 backdrop-blur-md z-30 transition-all">
      
      {/* Workspace Switcher & Breadcrumbs */}
      <div className="flex items-center gap-4 relative">
        <div className="flex items-center gap-2">
          <div className="flex h-5 w-5 items-center justify-center rounded bg-white/5 border border-white/10">
            <Cpu size={10} className="text-[#6366f1]" />
          </div>
          <button 
            onClick={() => setShowWorkspaceMenu(!showWorkspaceMenu)}
            className="flex items-center gap-1.5 text-xs font-bold text-white bg-white/[0.03] border border-white/[0.07] px-2.5 py-1.5 rounded-lg hover:bg-white/[0.06] transition-colors"
          >
            <span>{workspace}</span>
            <ChevronDown size={12} className="text-gray-500" />
          </button>
        </div>

        {/* Dropdown Menu */}
        {showWorkspaceMenu && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setShowWorkspaceMenu(false)} />
            <div className="absolute top-10 left-0 w-44 rounded-xl border border-white/[0.07] bg-[#0c0c12] p-1.5 shadow-2xl z-50">
              {['Prod Environment', 'Staging VPC', 'Local Sandbox'].map(item => (
                <button
                  key={item}
                  onClick={() => {
                    setWorkspace(item);
                    setShowWorkspaceMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    workspace === item ? 'bg-[#6366f1]/15 text-white' : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </>
        )}

        <div className="h-4 w-px bg-white/[0.07]" />
        <span className="text-xs text-gray-500 font-medium">/{currentPage}</span>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-4 justify-end">
        
        {/* Search Bar (Cmd+K) */}
        <div className="hidden lg:flex items-center gap-2.5 bg-white/[0.02] border border-white/[0.07] rounded-xl px-3.5 py-2 w-64 focus-within:border-[#6366f1]/50 focus-within:shadow-[0_0_15px_rgba(99,102,241,0.15)] transition-all group">
          <Search size={14} className="text-gray-500 group-focus-within:text-[#6366f1] transition-colors" />
          <input 
            type="text" 
            placeholder="Search telemetry..." 
            className="bg-transparent text-xs text-white placeholder-gray-600 focus:outline-none w-full font-mono"
          />
          <div className="flex items-center gap-0.5 text-[9px] text-gray-500 font-mono border border-white/10 px-1.5 py-0.5 rounded bg-white/5">
            ⌘K
          </div>
        </div>

        {/* Quick Action Button */}
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="hidden sm:flex items-center gap-1.5 bg-gradient-to-r from-[#6366f1] to-[#6366f1]/80 hover:shadow-[0_0_20px_rgba(99,102,241,0.35)] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all"
        >
          <Plus size={14} />
          <span>Direct Route</span>
        </motion.button>

        <div className="h-5 w-px bg-white/[0.07]"></div>

        {/* Theme Toggle */}
        <button 
          onClick={() => setDarkTheme(!darkTheme)}
          className="p-2 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] transition-all text-gray-400 hover:text-white"
        >
          {darkTheme ? <Moon size={15} /> : <Sun size={15} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2.5 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05] transition-all text-gray-400 hover:text-white">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#6366f1] ring-2 ring-[#06060a]"></span>
        </button>

        {/* User profile */}
        <motion.div 
          whileHover={{ scale: 1.02 }} 
          className="flex items-center gap-2.5 cursor-pointer bg-white/[0.02] border border-white/[0.07] rounded-full p-1 pr-3.5 hover:bg-white/[0.05] transition-all"
        >
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#6366f1]/30 to-[#00d4aa]/30 border border-white/[0.1] flex items-center justify-center font-bold text-xs text-white">
            {(user?.name || 'A').charAt(0)}
          </div>
          <div className="hidden sm:block text-left">
            <p className="text-[10px] font-bold text-white leading-none mb-0.5">{user?.name || 'Admin User'}</p>
            <p className="text-[8px] text-gray-500 font-mono tracking-wider leading-none uppercase">{user?.role || 'operator'}</p>
          </div>
        </motion.div>

      </div>
    </header>
  );
}
