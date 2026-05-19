import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Mail, Lock, User, Hexagon } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await register({ name, email, password });
    } catch (err) {} finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative p-4 bg-background overflow-hidden selection:bg-primary/30 text-white">
      <div className="app-background" />
      <div className="aurora-orb-2" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
        className="glass-panel p-10 w-full max-w-md relative z-10"
      >
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center font-bold text-white shadow-neon text-2xl relative overflow-hidden group">
            <div className="absolute inset-1 bg-card rounded-[14px] flex items-center justify-center">
               <Hexagon size={28} className="text-primary group-hover:rotate-180 transition-transform duration-700" />
            </div>
          </div>
        </div>
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2 tracking-tight">Create Profile</h2>
          <p className="text-textMuted text-sm">Join the next generation of AI support.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
           <div className="space-y-1.5">
            <label className="block text-sm font-medium text-textMuted">Full Name</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-textMuted group-focus-within:text-primary transition-colors">
                <User size={18} />
              </div>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-black/50 border border-borderDark rounded-xl pl-11 pr-4 py-3.5 text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder-gray-600 shadow-inner"
                placeholder="John Doe"
                required 
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-textMuted">Email Address</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-textMuted group-focus-within:text-primary transition-colors">
                <Mail size={18} />
              </div>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-black/50 border border-borderDark rounded-xl pl-11 pr-4 py-3.5 text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder-gray-600 shadow-inner"
                placeholder="john@supportflow.ai"
                required 
              />
            </div>
          </div>
          
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-textMuted">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-textMuted group-focus-within:text-primary transition-colors">
                <Lock size={18} />
              </div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/50 border border-borderDark rounded-xl pl-11 pr-4 py-3.5 text-white focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all placeholder-gray-600 shadow-inner"
                placeholder="••••••••"
                required 
              />
            </div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit" 
            disabled={loading}
            className="w-full bg-white hover:bg-gray-200 text-black font-bold rounded-xl px-4 py-4 transition-all flex justify-center items-center mt-6 shadow-[0_0_20px_rgba(255,255,255,0.2)]"
          >
            {loading ? <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" /> : 'Register Access'}
          </motion.button>
        </form>
        
        <p className="text-center mt-8 text-textMuted text-sm">
          Already cleared? <Link to="/login" className="text-white hover:text-primary font-medium transition-colors">Login Here</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;
