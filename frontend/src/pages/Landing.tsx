import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Play, Zap, MessageSquare, BarChart3, BrainCircuit, Check, Menu, X, ChevronDown, GitFork } from 'lucide-react';

const S: Record<string, React.CSSProperties> = {
  // Reset
  root: { fontFamily: '"DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', margin: 0, padding: 0, boxSizing: 'border-box', overflowX: 'hidden', color: '#111', background: '#fff' },

  // Navbar
  nav: { position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000, background: 'rgba(255,255,255,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #e5e7eb', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  navInner: { maxWidth: 1280, margin: '0 auto', padding: '0 32px', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
  logo: { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' },
  logoIcon: { width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #2563eb, #4f46e5)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 15, boxShadow: '0 4px 12px rgba(37,99,235,0.35)' },
  logoText: { fontWeight: 800, fontSize: 18, color: '#111', letterSpacing: '-0.5px' },
  navLinks: { display: 'flex', alignItems: 'center', gap: 2 },
  navLink: { display: 'flex', alignItems: 'center', gap: 3, padding: '8px 14px', fontSize: 14, fontWeight: 500, color: '#4b5563', textDecoration: 'none', borderRadius: 8, transition: 'all 0.15s', cursor: 'pointer' },
  navRight: { display: 'flex', alignItems: 'center', gap: 12 },
  navSignIn: { fontSize: 14, fontWeight: 500, color: '#4b5563', textDecoration: 'none', padding: '8px 12px', borderRadius: 8, transition: 'color 0.15s' },
  navCta: { background: '#2563eb', color: '#fff', border: 'none', padding: '10px 22px', borderRadius: 9, fontSize: 14, fontWeight: 700, cursor: 'pointer', boxShadow: '0 2px 12px rgba(37,99,235,0.3)', transition: 'all 0.2s', textDecoration: 'none', display: 'inline-block' },

  // Hero
  hero: { minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative', overflow: 'hidden', background: 'linear-gradient(135deg, #0a0e2e 0%, #0d1545 45%, #1a0a4e 100%)', paddingTop: 64 },
  heroGrid: { position: 'absolute', inset: 0, opacity: 0.15, backgroundImage: 'linear-gradient(rgba(100,140,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(100,140,255,0.4) 1px, transparent 1px)', backgroundSize: '60px 60px' },
  heroBlob1: { position: 'absolute', top: '20%', left: '30%', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.3) 0%, transparent 70%)', filter: 'blur(80px)' },
  heroBlob2: { position: 'absolute', bottom: '10%', right: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,46,234,0.25) 0%, transparent 70%)', filter: 'blur(80px)' },
  heroInner: { position: 'relative', zIndex: 10, maxWidth: 1280, margin: '0 auto', padding: '80px 32px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' },
  heroBadge: { display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(59,130,246,0.15)', border: '1px solid rgba(59,130,246,0.3)', color: '#93c5fd', fontSize: 12, fontWeight: 700, padding: '8px 16px', borderRadius: 999, marginBottom: 24, textTransform: 'uppercase', letterSpacing: '0.08em' },
  heroH1: { fontSize: 58, fontWeight: 900, lineHeight: 1.1, marginBottom: 24, color: '#fff', letterSpacing: '-1.5px' },
  heroAccent: { background: 'linear-gradient(90deg, #60a5fa, #34d399, #818cf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', display: 'block' },
  heroP: { fontSize: 18, lineHeight: 1.7, color: '#94a3b8', marginBottom: 40, maxWidth: 520 },
  heroBtns: { display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' },
  btnPrimary: { display: 'inline-flex', alignItems: 'center', gap: 10, background: '#2563eb', color: '#fff', padding: '14px 28px', borderRadius: 10, fontSize: 15, fontWeight: 700, textDecoration: 'none', boxShadow: '0 4px 20px rgba(37,99,235,0.4)', border: 'none', cursor: 'pointer', transition: 'all 0.2s' },
  btnSecondary: { display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(255,255,255,0.08)', color: '#fff', padding: '14px 28px', borderRadius: 10, fontSize: 15, fontWeight: 600, border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', backdropFilter: 'blur(8px)', transition: 'all 0.2s', textDecoration: 'none' },
  playIcon: { width: 30, height: 30, borderRadius: '50%', background: 'rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' },

  // Hero card mockup
  heroCard: { background: '#fff', borderRadius: 20, padding: 28, boxShadow: '0 30px 80px rgba(0,0,20,0.6)', border: '1px solid rgba(255,255,255,0.08)', position: 'relative' },
  cardBar1: { height: 12, borderRadius: 99, background: 'linear-gradient(90deg, #6366f1, #818cf8)', marginBottom: 14, width: '75%' },
  cardBar2: { height: 9, borderRadius: 99, background: '#f1f5f9', marginBottom: 10 },
  cardBar3: { height: 9, borderRadius: 99, background: '#f1f5f9', marginBottom: 10, width: '85%' },
  cardBar4: { height: 9, borderRadius: 99, background: '#f1f5f9', marginBottom: 10, width: '70%' },
  cardBtnRow: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, margin: '20px 0' },
  cardBtn1: { height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #2dd4bf, #06b6d4)', boxShadow: '0 4px 16px rgba(45,212,191,0.35)' },
  cardBtn2: { height: 48, borderRadius: 12, background: 'linear-gradient(135deg, #06b6d4, #22d3ee)', boxShadow: '0 4px 16px rgba(6,182,212,0.35)' },
  cardFootBar: { height: 9, borderRadius: 99, background: 'linear-gradient(90deg, #818cf8, #6366f1)', width: '45%' },
  floatBadge1: { position: 'absolute', top: -18, right: -18, background: '#fff', borderRadius: 14, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.15)', border: '1px solid #f1f5f9' },
  floatBadge2: { position: 'absolute', bottom: -18, left: -18, background: '#fff', borderRadius: 14, padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 8px 30px rgba(0,0,0,0.15)', border: '1px solid #f1f5f9' },
  badgeIcon: { width: 32, height: 32, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center' },
  badgeLabel: { fontSize: 11, color: '#9ca3af', lineHeight: 1 },
  badgeValue: { fontSize: 14, fontWeight: 800, color: '#111', lineHeight: 1, marginTop: 3 },

  // Stats bar
  statsBar: { borderTop: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(12px)' },
  statsInner: { maxWidth: 1280, margin: '0 auto', padding: '24px 32px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 },
  statItem: { display: 'flex', flexDirection: 'column', alignItems: 'flex-start' },
  statValue: { fontSize: 32, fontWeight: 900, color: '#fff', letterSpacing: '-1px', lineHeight: 1 },
  statLabel: { fontSize: 13, color: '#6b7280', marginTop: 4 },

  // Features
  features: { background: '#f8fafc', padding: '96px 32px' },
  featuresInner: { maxWidth: 1280, margin: '0 auto' },
  sectionTag: { display: 'inline-block', background: '#eff6ff', border: '1px solid #bfdbfe', color: '#2563eb', fontSize: 11, fontWeight: 800, padding: '6px 16px', borderRadius: 999, marginBottom: 16, textTransform: 'uppercase', letterSpacing: '0.1em' },
  sectionH2: { fontSize: 40, fontWeight: 900, color: '#0f172a', marginBottom: 16, letterSpacing: '-1px' },
  sectionSub: { fontSize: 17, color: '#64748b', maxWidth: 560, lineHeight: 1.7, marginBottom: 56 },
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 },
  featureCard: { background: '#fff', borderRadius: 18, padding: 28, border: '1px solid #e2e8f0', boxShadow: '0 2px 8px rgba(0,0,0,0.04)', transition: 'all 0.25s', cursor: 'default' },
  featureIcon: { width: 48, height: 48, borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, color: '#fff' },
  featureH3: { fontSize: 16, fontWeight: 800, color: '#0f172a', marginBottom: 10 },
  featureP: { fontSize: 14, color: '#64748b', lineHeight: 1.7 },

  // CTA banner
  ctaBanner: { background: 'linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%)', padding: '96px 32px', textAlign: 'center', position: 'relative', overflow: 'hidden' },
  ctaDots: { position: 'absolute', inset: 0, opacity: 0.08, backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize: '28px 28px' },
  ctaH2: { fontSize: 42, fontWeight: 900, color: '#fff', marginBottom: 18, letterSpacing: '-1px' },
  ctaP: { fontSize: 18, color: '#bfdbfe', marginBottom: 40, maxWidth: 560, margin: '0 auto 40px' },
  ctaBtns: { display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' },
  ctaBtnWhite: { background: '#fff', color: '#1d4ed8', padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 800, textDecoration: 'none', boxShadow: '0 8px 24px rgba(0,0,0,0.15)', border: 'none', cursor: 'pointer', display: 'inline-block' },
  ctaBtnOutline: { background: 'transparent', color: '#fff', padding: '14px 32px', borderRadius: 10, fontSize: 15, fontWeight: 600, border: '1px solid rgba(255,255,255,0.4)', cursor: 'pointer', display: 'inline-block', textDecoration: 'none' },

  // Footer
  footer: { background: '#0f172a', padding: '48px 32px' },
  footerInner: { maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24 },
  footerLogoRow: { display: 'flex', alignItems: 'center', gap: 10 },
  footerLogoIcon: { width: 30, height: 30, borderRadius: 8, background: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 900, fontSize: 13 },
  footerLogoText: { fontWeight: 800, fontSize: 15, color: '#fff' },
  footerCopy: { fontSize: 13, color: '#64748b' },
  footerLinks: { display: 'flex', gap: 24 },
  footerLink: { fontSize: 13, color: '#64748b', textDecoration: 'none', transition: 'color 0.15s', cursor: 'pointer' },
};

const features = [
  { icon: BrainCircuit, title: 'AI Ticket Classifier', desc: 'Paste any customer message and get instant GPT-4 powered classification — category, priority, and suggested routing in under 2 seconds.', color: 'linear-gradient(135deg, #3b82f6, #6366f1)' },
  { icon: MessageSquare, title: 'AI Copilot Chatbot', desc: 'Built-in support assistant chatbot powered by OpenAI. Ask questions about your ticket queue, routing rules, or system health in real time.', color: 'linear-gradient(135deg, #06b6d4, #3b82f6)' },
  { icon: GitFork, title: 'Smart Routing Engine', desc: 'Automatically routes classified tickets to the right team — Billing, Technical, Account, or General — with configurable confidence thresholds.', color: 'linear-gradient(135deg, #6366f1, #a855f7)' },
  { icon: BarChart3, title: 'Live Analytics Dashboard', desc: 'Real-time KPI cards, ticket ingestion charts, intent distribution pie charts, and a live activity feed with system health telemetry.', color: 'linear-gradient(135deg, #a855f7, #ec4899)' },
];

const stats = [
  { value: '120+', label: 'Successful Projects' },
  { value: '40+', label: 'Satisfied Clients' },
  { value: '10+', label: 'Team Members' },
  { value: '20+', label: 'Industries Served' },
];

const navItems = ['Industries', 'Services', 'Expertise', 'Insights', 'About Us', 'Careers'];

export default function LandingPage() {
  const [hoverCard, setHoverCard] = useState<number | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [float1Y, setFloat1Y] = useState(0);
  const [float2Y, setFloat2Y] = useState(0);

  useEffect(() => {
    let frame: number;
    let t = 0;
    const animate = () => {
      t += 0.02;
      setFloat1Y(Math.sin(t) * 8);
      setFloat2Y(Math.sin(t + 1.5) * 6);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div style={S.root}>
      {/* ── NAVBAR ── */}
      <nav style={S.nav}>
        <div style={S.navInner}>
          <Link to="/" style={S.logo}>
            <div style={S.logoIcon}>S</div>
            <span style={S.logoText}>SupportFlow</span>
          </Link>

          <div style={S.navLinks}>
            {navItems.map(item => (
              <a key={item} href="#" style={S.navLink}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#eff6ff'; (e.currentTarget as HTMLElement).style.color = '#2563eb'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; (e.currentTarget as HTMLElement).style.color = '#4b5563'; }}
              >
                {item}
                {['Industries', 'Services', 'Expertise', 'Insights'].includes(item) && <ChevronDown size={13} style={{ opacity: 0.5 }} />}
              </a>
            ))}
          </div>

          <div style={S.navRight}>
            <Link to="/login" style={S.navSignIn}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#2563eb'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#4b5563'; }}
            >Sign In</Link>
            <Link to="/register" style={S.navCta}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = '#1d4ed8'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = '#2563eb'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
            >Contact Us</Link>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', padding: 8 }} onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={S.hero}>
        <div style={S.heroGrid} />
        <div style={S.heroBlob1} />
        <div style={S.heroBlob2} />

        <div style={S.heroInner}>
          {/* Left */}
          <div>
            <div style={S.heroBadge}>
              <Zap size={13} color="#93c5fd" />
              Powered by OpenAI GPT-4
            </div>

            <h1 style={S.heroH1}>
              AI Support Ops,
              <span style={S.heroAccent}>Built for Your Team</span>
            </h1>

            <p style={S.heroP}>
              Classify tickets instantly, auto-route to the right team, and chat with your
              AI Copilot — all from one intelligent dashboard.
            </p>

            <div style={S.heroBtns}>
              <Link to="/register" style={S.btnPrimary}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(37,99,235,0.5)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 20px rgba(37,99,235,0.4)'; }}
              >
                Get Started Today <ArrowRight size={18} />
              </Link>
              <a href="#" style={S.btnSecondary}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.14)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.08)'; }}
              >
                <div style={S.playIcon}><Play size={12} fill="#fff" color="#fff" /></div>
                Watch Demo
              </a>
            </div>
          </div>

          {/* Right: Dashboard card */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div style={{ position: 'relative', width: '100%', maxWidth: 460 }}>
              <div style={S.heroCard}>
                <div style={S.cardBar1} />
                <div style={S.cardBar2} />
                <div style={S.cardBar3} />
                <div style={S.cardBar4} />
                <div style={S.cardBtnRow}>
                  <div style={S.cardBtn1} />
                  <div style={S.cardBtn2} />
                </div>
                <div style={S.cardFootBar} />
              </div>

              {/* Floating badge 1 */}
              <div style={{ ...S.floatBadge1, transform: `translateY(${float1Y}px)`, transition: 'transform 0.05s linear' }}>
                <div style={{ ...S.badgeIcon, background: '#f0fdf4' }}>
                  <Check size={16} color="#16a34a" />
                </div>
                <div>
                  <div style={S.badgeLabel}>Auto-routed</div>
                  <div style={S.badgeValue}>1,248 Tickets</div>
                </div>
              </div>

              {/* Floating badge 2 */}
              <div style={{ ...S.floatBadge2, transform: `translateY(${float2Y}px)`, transition: 'transform 0.05s linear' }}>
                <div style={{ ...S.badgeIcon, background: '#eff6ff' }}>
                  <BrainCircuit size={15} color="#2563eb" />
                </div>
                <div>
                  <div style={S.badgeLabel}>AI Accuracy</div>
                  <div style={S.badgeValue}>98.2%</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div style={S.statsBar}>
          <div style={S.statsInner}>
            {stats.map(s => (
              <div key={s.label} style={S.statItem}>
                <span style={S.statValue}>{s.value}</span>
                <span style={S.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section style={S.features}>
        <div style={S.featuresInner}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div style={S.sectionTag}>What's Inside</div>
            <h2 style={{ ...S.sectionH2, margin: '12px auto 16px' }}>Your full AI support operations stack</h2>
            <p style={{ ...S.sectionSub, margin: '0 auto 0' }}>
              Everything ships out of the box — classifier, chatbot, router, and live analytics.
            </p>
          </div>

          <div style={S.grid4}>
            {features.map((f, i) => (
              <div
                key={f.title}
                style={{
                  ...S.featureCard,
                  transform: hoverCard === i ? 'translateY(-8px)' : 'none',
                  boxShadow: hoverCard === i ? '0 20px 40px rgba(0,0,0,0.12)' : '0 2px 8px rgba(0,0,0,0.04)',
                }}
                onMouseEnter={() => setHoverCard(i)}
                onMouseLeave={() => setHoverCard(null)}
              >
                <div style={{ ...S.featureIcon, background: f.color }}>
                  <f.icon size={22} />
                </div>
                <h3 style={S.featureH3}>{f.title}</h3>
                <p style={S.featureP}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section style={S.ctaBanner}>
        <div style={S.ctaDots} />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <h2 style={S.ctaH2}>Start classifying tickets with AI today</h2>
          <p style={S.ctaP}>
            Register your account and instantly access the AI classifier, smart routing engine, copilot chatbot, and live analytics dashboard.
          </p>
          <div style={S.ctaBtns}>
            <Link to="/register" style={S.ctaBtnWhite}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-2px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; }}
            >Start Free Trial →</Link>
            <Link to="/login" style={S.ctaBtnOutline}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >Sign In</Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={S.footer}>
        <div style={S.footerInner}>
          <div style={S.footerLogoRow}>
            <div style={S.footerLogoIcon}>S</div>
            <span style={S.footerLogoText}>SupportFlow AI</span>
          </div>
          <span style={S.footerCopy}>© 2026 SupportFlow AI. All rights reserved.</span>
          <div style={S.footerLinks}>
            {['Privacy', 'Terms', 'Contact'].map(l => (
              <a key={l} href="#" style={S.footerLink}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#94a3b8'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = '#64748b'; }}
              >{l}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
