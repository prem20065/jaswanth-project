import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Zap, Shield, BarChart3, BrainCircuit, ChevronRight, Menu, X } from 'lucide-react';

const features = [
  { icon: <BrainCircuit size={24} />, title: 'AI Classification Engine', desc: 'GPT-4 powered intent detection with 98.2% accuracy. Routes tickets to the right team in milliseconds.' },
  { icon: <Zap size={24} />, title: 'Real-time Analytics', desc: 'Live dashboards tracking volume, priority distribution, resolution rates, and AI confidence scores.' },
  { icon: <Shield size={24} />, title: 'Enterprise Security', desc: 'JWT auth, bcrypt hashing, rate limiting, CORS protection. SOC 2 ready architecture out of the box.' },
  { icon: <BarChart3 size={24} />, title: 'CRM Integration', desc: 'Connects to your existing workflow. Slack, Zendesk, HubSpot native sync with zero configuration.' },
];

const stats = [
  { value: '98.2%', label: 'AI Accuracy' },
  { value: '<200ms', label: 'Avg Response' },
  { value: '10M+', label: 'Tickets Classified' },
  { value: '500+', label: 'Enterprise Teams' },
];

const ease = 'easeOut' as const;

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();
  const navBg = useTransform(scrollY, [0, 80], ['rgba(0,0,0,0)', 'rgba(0,0,0,0.85)']);

  return (
    <div className="min-h-screen bg-[#000] text-white overflow-x-hidden selection:bg-purple-500/30">

      {/* ── Ambient Background ── */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-purple-600/20 blur-[140px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-blue-600/15 blur-[140px]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* ── Navbar ── */}
      <motion.nav style={{ backgroundColor: navBg }} className="fixed top-0 w-full z-50 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(147,51,234,0.5)] text-sm font-black">S</div>
            SupportFlow
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm text-gray-400">
            {['Features', 'Analytics', 'AI Copilot', 'Pricing'].map(item => (
              <a key={item} href="#" className="hover:text-white transition-colors">{item}</a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link to="/login" className="text-sm text-gray-400 hover:text-white transition-colors px-4 py-2">Sign in</Link>
            <Link to="/register">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                className="bg-white text-black text-sm font-bold px-5 py-2.5 rounded-full hover:bg-gray-100 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)]">
                Get started free
              </motion.button>
            </Link>
          </div>
          <button className="md:hidden text-gray-400 hover:text-white" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, ease }}
            className="md:hidden bg-black/95 border-t border-white/5 px-6 py-6 flex flex-col gap-5 text-sm">
            {['Features', 'Analytics', 'AI Copilot', 'Pricing'].map(item => (
              <a key={item} href="#" className="text-gray-400 hover:text-white transition-colors">{item}</a>
            ))}
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="flex-1 text-center border border-white/10 rounded-full py-2.5 text-gray-300 hover:bg-white/5 transition-all">Sign in</Link>
              <Link to="/register" className="flex-1 text-center bg-white text-black font-bold rounded-full py-2.5 hover:bg-gray-100 transition-all">Get started</Link>
            </div>
          </motion.div>
        )}
      </motion.nav>

      {/* ── Hero ── */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 relative">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm text-gray-300 mb-8 hover:bg-white/10 transition-colors cursor-pointer group">
          <Sparkles size={14} className="text-purple-400" />
          Introducing SupportFlow AI 2.0
          <ChevronRight size={14} className="text-gray-500 group-hover:translate-x-0.5 transition-transform" />
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7, ease }}
          className="text-5xl sm:text-7xl md:text-[88px] font-black tracking-tighter leading-[0.95] mb-8 max-w-5xl mx-auto">
          <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40">
            AI-powered support<br />for modern teams.
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease }}
          className="text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          Automatically classify, route, and resolve support tickets using state-of-the-art AI.
          Built for high-growth startups and enterprise teams that move fast.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7, ease }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <Link to="/register">
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 bg-white text-black font-bold px-7 py-4 rounded-full text-base shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.3)] transition-all">
              Start for free <ArrowRight size={18} />
            </motion.button>
          </Link>
          <Link to="/login">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 bg-white/5 border border-white/10 text-white font-semibold px-7 py-4 rounded-full text-base backdrop-blur-md hover:bg-white/10 transition-all">
              Sign in to dashboard
            </motion.button>
          </Link>
        </motion.div>

        {/* Dashboard Preview */}
        <motion.div
          initial={{ opacity: 0, y: 80, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.9, ease }}
          className="mt-20 w-full max-w-5xl mx-auto relative"
        >
          <div className="absolute -inset-px bg-gradient-to-b from-purple-500/30 via-blue-500/10 to-transparent rounded-2xl blur-sm" />
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-[#0a0a0a] shadow-[0_40px_120px_rgba(0,0,0,0.8)]">
            <div className="h-11 bg-[#111] border-b border-white/5 flex items-center px-4 gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/70" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
              <div className="w-3 h-3 rounded-full bg-green-500/70" />
              <div className="ml-4 flex-1 bg-white/5 rounded-md h-6 flex items-center px-3">
                <span className="text-gray-500 text-xs">app.supportflow.ai/dashboard</span>
              </div>
            </div>
            <div className="p-6 grid grid-cols-12 gap-4 min-h-[300px]">
              <div className="col-span-2 flex flex-col gap-2">
                {['Dashboard', 'Tickets', 'Analytics', 'AI Copilot', 'Settings'].map((s, i) => (
                  <div key={s} className={`h-8 rounded-lg flex items-center px-3 text-[11px] font-medium ${i === 0 ? 'bg-white/10 text-white' : 'text-gray-600'}`}>{s}</div>
                ))}
              </div>
              <div className="col-span-10 flex flex-col gap-4">
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { l: 'Total Tickets', v: '1,248', c: 'bg-purple-500/10 border-purple-500/20' },
                    { l: 'Critical', v: '42', c: 'bg-red-500/10 border-red-500/20' },
                    { l: 'AI Accuracy', v: '98.2%', c: 'bg-green-500/10 border-green-500/20' },
                    { l: 'Resolved', v: '856', c: 'bg-blue-500/10 border-blue-500/20' }
                  ].map(c => (
                    <div key={c.l} className={`rounded-xl border p-4 ${c.c}`}>
                      <div className="text-[10px] text-gray-500 mb-1">{c.l}</div>
                      <div className="text-xl font-black text-white">{c.v}</div>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-3 flex-1">
                  <div className="col-span-2 bg-white/[0.03] border border-white/5 rounded-xl p-4">
                    <div className="text-[10px] text-gray-500 mb-3">Ticket Volume Trend</div>
                    <div className="flex items-end gap-1.5 h-20">
                      {[40, 65, 50, 80, 100, 35, 28].map((h, i) => (
                        <div key={i} className="flex-1 bg-purple-500/30 rounded-sm" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  <div className="bg-white/[0.03] border border-white/5 rounded-xl p-4">
                    <div className="text-[10px] text-gray-500 mb-3">AI Copilot</div>
                    <div className="space-y-2">
                      <div className="bg-purple-500/10 rounded-lg p-2 text-[10px] text-purple-300">Category: Billing</div>
                      <div className="bg-green-500/10 rounded-lg p-2 text-[10px] text-green-300">Priority: Low</div>
                      <div className="bg-white/5 rounded-lg p-2 text-[10px] text-gray-400">Route → Finance</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="border-y border-white/5 py-14 bg-white/[0.02]">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {stats.map((s, i) => (
            <motion.div key={s.label}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease }}>
              <div className="text-3xl font-black text-white mb-1">{s.value}</div>
              <div className="text-sm text-gray-500">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Features Grid ── */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease }} className="text-center mb-20">
          <div className="inline-flex items-center gap-2 text-sm text-purple-400 bg-purple-500/10 border border-purple-500/20 px-4 py-1.5 rounded-full mb-6">
            <Sparkles size={14} /> Core Capabilities
          </div>
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-6">
            Everything your support<br />team needs.
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">One platform to classify, route, analyze, and resolve. Powered by the same AI that runs the best support teams in the world.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((f, i) => (
            <motion.div key={f.title}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6, ease }}
              whileHover={{ y: -6 }}
              className="group relative p-8 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-purple-500/30 hover:bg-white/[0.05] transition-all duration-300 cursor-default overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-purple-400 mb-5 group-hover:shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all">
                {f.icon}
              </div>
              <h3 className="text-lg font-bold text-white mb-3">{f.title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── AI Copilot Demo ── */}
      <section className="py-32 px-6 relative">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-purple-950/20 to-transparent pointer-events-none" />
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease }} className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-white mb-5">Meet your AI Copilot.</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">Paste any customer message. The AI instantly classifies intent, sets priority, and recommends routing — in under 200ms.</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease }}
            className="rounded-2xl border border-white/10 bg-[#0a0a0a] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <div className="border-b border-white/5 px-6 py-4 flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
              <span className="text-sm font-medium text-gray-300">AI Copilot — Live</span>
            </div>
            <div className="p-8 grid md:grid-cols-2 gap-8">
              <div>
                <div className="text-xs uppercase font-bold text-gray-500 mb-3 tracking-wider">Customer Message</div>
                <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-gray-300 text-sm leading-relaxed mb-4 font-mono">
                  "Hi, I was charged twice for my October subscription — $49.99 appeared twice on my Visa ending in 4242. Please help urgently!"
                </div>
                <div className="inline-flex items-center gap-2 text-xs text-gray-500 bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                  AI processing in 182ms...
                </div>
              </div>
              <div>
                <div className="text-xs uppercase font-bold text-gray-500 mb-3 tracking-wider">AI Analysis Output</div>
                <div className="space-y-3">
                  {[
                    { label: 'Intent Category', value: 'Billing Dispute', color: 'bg-blue-500/10 border-blue-500/20 text-blue-300' },
                    { label: 'Priority Level', value: '🔴 High', color: 'bg-red-500/10 border-red-500/20 text-red-300' },
                    { label: 'Suggested Routing', value: 'Finance → Refunds Team', color: 'bg-purple-500/10 border-purple-500/20 text-purple-300' },
                    { label: 'Confidence Score', value: '97.4%', color: 'bg-green-500/10 border-green-500/20 text-green-300' },
                  ].map(r => (
                    <div key={r.label} className={`flex justify-between items-center px-4 py-3 rounded-xl border ${r.color} text-sm`}>
                      <span className="text-gray-400 text-xs">{r.label}</span>
                      <span className="font-bold">{r.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-40 px-6 text-center relative">
        <div className="absolute inset-0 -z-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[100px]" />
        </div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6">Ready to ship?</h2>
          <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">Join 500+ teams automating their support with SupportFlow AI. Free tier available, no credit card required.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 bg-white text-black font-bold px-8 py-4 rounded-full text-base shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.35)] transition-all">
                Start building for free <ArrowRight size={18} />
              </motion.button>
            </Link>
            <Link to="/login">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 border border-white/10 bg-white/5 text-white font-semibold px-8 py-4 rounded-full text-base hover:bg-white/10 transition-all backdrop-blur-md">
                Sign in <ChevronRight size={18} />
              </motion.button>
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/5 py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2 font-bold text-white">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-xs font-black">S</div>
            SupportFlow AI
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Docs', 'Status'].map(l => (
              <a key={l} href="#" className="hover:text-white transition-colors">{l}</a>
            ))}
          </div>
          <p>© 2025 SupportFlow AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
