import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await login({ email, password }); } catch (err) {} finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex bg-[#000] text-white overflow-hidden selection:bg-purple-500/30">

      {/* Left: Decorative Panel */}
      <div className="hidden lg:flex flex-1 relative flex-col items-center justify-center p-16 bg-[#050505] border-r border-white/5 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-purple-600/20 blur-[120px]" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-blue-600/15 blur-[120px]" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:32px_32px]" />
        </div>
        <div className="relative z-10 text-center max-w-md">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-black text-2xl shadow-[0_0_30px_rgba(147,51,234,0.5)] mx-auto mb-8">S</div>
          <h1 className="text-4xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
            SupportFlow AI
          </h1>
          <p className="text-gray-400 text-base leading-relaxed">
            The intelligent layer for modern customer support. AI-powered classification, routing, and resolution at enterprise scale.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-4 text-left">
            {[
              { v: '98.2%', l: 'AI Accuracy' },
              { v: '<200ms', l: 'Response Time' },
              { v: '10M+', l: 'Tickets Resolved' },
              { v: '500+', l: 'Teams Trust Us' },
            ].map(s => (
              <div key={s.l} className="bg-white/[0.03] border border-white/10 rounded-xl p-4">
                <div className="text-2xl font-black text-white mb-1">{s.v}</div>
                <div className="text-xs text-gray-500">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Login Form */}
      <div className="flex-1 lg:max-w-[520px] flex items-center justify-center p-8 relative">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-purple-600/10 blur-[100px]" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-sm"
        >
          <div className="mb-10">
            <div className="lg:hidden flex items-center gap-2.5 font-bold text-lg mb-8">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center font-black text-sm shadow-[0_0_15px_rgba(147,51,234,0.5)]">S</div>
              SupportFlow AI
            </div>
            <h2 className="text-3xl font-black tracking-tight text-white mb-2">Welcome back</h2>
            <p className="text-gray-400 text-sm">Sign in to your workspace.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-300">Email address</label>
              <div className="relative group">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors z-10" />
                <input
                  type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  placeholder="admin@supportflow.ai"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-4 py-3.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(147,51,234,0.15)] transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm font-medium text-gray-300">Password</label>
                <a href="#" className="text-sm text-purple-400 hover:text-purple-300 transition-colors">Forgot?</a>
              </div>
              <div className="relative group">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-purple-400 transition-colors z-10" />
                <input
                  type={showPwd ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} required
                  placeholder="••••••••"
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-11 pr-11 py-3.5 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-purple-500/60 focus:bg-white/[0.07] focus:shadow-[0_0_20px_rgba(147,51,234,0.15)] transition-all"
                />
                <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors">
                  {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-3 cursor-pointer group">
              <div className="relative">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-4 h-4 rounded border border-white/20 bg-white/5 peer-checked:bg-purple-600 peer-checked:border-purple-600 transition-all" />
              </div>
              <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Remember me for 30 days</span>
            </label>

            <motion.button
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              type="submit" disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold py-3.5 rounded-xl text-sm shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.25)] transition-all mt-2 disabled:opacity-60"
            >
              {loading
                ? <div className="w-5 h-5 border-2 border-black/20 border-t-black rounded-full animate-spin" />
                : <><span>Sign in</span><ArrowRight size={16} /></>
              }
            </motion.button>
          </form>

          <p className="text-center mt-8 text-gray-500 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-white font-semibold hover:text-purple-300 transition-colors">Create one free</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
