
import { Search, Bell, Command } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const { user } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Overview', path: '/dashboard' },
    { name: 'Tickets', path: '/tickets' },
    { name: 'Analytics', path: '/analytics' },
    { name: 'AI Insights', path: '/insights' },
    { name: 'Settings', path: '/settings' },
  ];

  return (
    <header className="h-16 border-b border-borderDark flex items-center px-6 justify-between sticky top-0 bg-[#030303]/80 backdrop-blur-xl z-30">
      
      {/* Centered Pill Navigation */}
      <div className="flex-1 flex justify-center hidden md:flex">
        <nav className="flex items-center gap-1 bg-[#0a0a0a] p-1 rounded-full border border-borderDark shadow-inner">
          {navItems.map((item) => {
            const active = location.pathname === item.path || (location.pathname === '/' && item.path === '/dashboard');
            return (
              <Link key={item.name} to={item.path} className="relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors z-10 group">
                {active && (
                  <motion.div 
                    layoutId="navbar-pill"
                    className="absolute inset-0 bg-white/10 rounded-full border border-white/10 z-[-1]"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className={active ? "text-white" : "text-textMuted group-hover:text-white"}>
                  {item.name}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-5 justify-end">
        <div className="hidden lg:flex items-center gap-2 bg-[#0a0a0a] border border-borderDark focus-within:border-primary/50 focus-within:shadow-neon rounded-full px-4 py-1.5 w-64 transition-all group">
          <Search size={14} className="text-textMuted group-focus-within:text-primary transition-colors" />
          <input type="text" placeholder="Search..." className="bg-transparent outline-none w-full text-xs text-white placeholder-textMuted" />
          <div className="flex items-center gap-1 text-[9px] text-textMuted font-mono border border-borderDark px-1.5 py-0.5 rounded bg-white/5">
            <Command size={10} /> K
          </div>
        </div>

        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="relative text-textMuted hover:text-white transition-colors">
          <Bell size={18} />
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-accent rounded-full shadow-[0_0_10px_rgba(236,72,153,0.8)]"></span>
        </motion.button>
        
        <div className="h-5 w-px bg-borderDark"></div>
        
        <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-white leading-tight">{user?.name || 'Admin'}</p>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent p-[1px] shadow-neon">
            <div className="w-full h-full bg-[#0a0a0a] rounded-full flex items-center justify-center font-bold text-xs text-white">
              {(user?.name || 'A').charAt(0)}
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};

export default Navbar;
