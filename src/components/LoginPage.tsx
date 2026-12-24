import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { DEMO_CREDENTIALS, useAuth } from '../context/AuthContext';
import { SITE_META } from '../data/projectData';

interface LoginPageProps {
  onBack: () => void;
  onSuccess: () => void;
}

export function LoginPage({ onBack, onSuccess }: LoginPageProps) {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onBack]);

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const res = await login(email, password, remember);
    setSubmitting(false);

    if (!res.ok) {
      setError(res.error || 'Unable to sign in. Please verify your credentials.');
      return;
    }

    onSuccess();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex min-h-screen w-full overflow-hidden bg-[#080B10] text-[#F4F7FA]"
    >
      {/* Subtle full-screen grid */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-35" />
      <div className="pointer-events-none absolute inset-0 noise-overlay" />

      {/* Main Split Layout */}
      <div className="relative z-10 grid w-full grid-cols-1 lg:grid-cols-12">
        {/* Left Atmospheric Visual Panel (Desktop) */}
        <div className="relative hidden flex-col justify-between overflow-hidden border-r border-[#C5CDD5]/12 p-12 lg:col-span-6 lg:flex xl:col-span-7 xl:p-16">
          <img
            src="/images/hero-plant.jpg"
            alt="Illustrative petrochemical plant view at blue hour"
            className="animate-hero-zoom absolute inset-0 h-full w-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#080B10] via-[#080B10]/60 to-[#080B10]/75" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080B10]/70 via-transparent to-[#080B10]/80" />
          <div className="pointer-events-none absolute inset-0 blueprint-grid opacity-30" />

          {/* Top Bar */}
          <div className="relative flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="group inline-flex cursor-pointer items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#C5CDD5] uppercase transition-colors hover:text-[#00C8FF]"
            >
              <span className="flex h-8 w-8 items-center justify-center border border-[#C5CDD5]/25 bg-[#080B10]/70 backdrop-blur-md transition-colors group-hover:border-[#00C8FF]">
                <ArrowLeft className="h-3.5 w-3.5" />
              </span>
              <span>Back to Overview</span>
            </button>

            <span className="border border-[#C5CDD5]/20 bg-[#080B10]/70 px-3 py-1.5 font-mono text-[9px] tracking-[0.22em] text-[#C5CDD5]/85 uppercase backdrop-blur-md">
              PORTAL // ACCESS
            </span>
          </div>

          {/* Center-Bottom Editorial Copy */}
          <div className="relative max-w-xl">
            <div className="mb-6 flex items-center gap-4">
              <BrandLogo size="lg" />
              <div>
                <div className="font-display text-lg font-semibold tracking-[0.18em] text-[#F4F7FA]">
                  {SITE_META.companyShort}
                </div>
                <div className="font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                  Project Reference Portal
                </div>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.4rem,4.4vw,4rem)] font-semibold uppercase leading-[0.96] tracking-[-0.03em] text-[#F4F7FA]">
              Kothari
              <span className="block text-metallic">Petrochemical</span>
              <span className="block text-[#F4F7FA]">
                Showcase<span className="text-[#00C8FF]">.</span>
              </span>
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-[#C5CDD5]/85">
              Sign in to explore the complete multidisciplinary engineering showcase, animated
              conceptual schematics, interactive 3D plant model, engineering workflow, and visual
              gallery.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#C5CDD5]/15 pt-6 font-mono text-[9px] tracking-[0.18em] text-[#8995A3] uppercase">
              <div>
                <div className="text-[#00C8FF]">05 MODULES</div>
                <div className="mt-1 text-[#C5CDD5]">Scope &amp; Schematics</div>
              </div>
              <div>
                <div className="text-[#00C8FF]">WEBGL 3D</div>
                <div className="mt-1 text-[#C5CDD5]">Conceptual Plant</div>
              </div>
              <div>
                <div className="text-[#00C8FF]">GALLERY</div>
                <div className="mt-1 text-[#C5CDD5]">Illustrative Plates</div>
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between font-mono text-[9px] tracking-[0.18em] text-[#8995A3] uppercase">
            <span>{SITE_META.location}</span>
            <span>Illustrative Background Visual</span>
          </div>
        </div>

        {/* Right Sign-In Form Panel */}
        <div className="relative flex min-h-screen flex-col justify-between px-6 py-8 sm:px-12 lg:col-span-6 lg:justify-center lg:px-16 xl:col-span-5 xl:px-20">
          {/* Glow accent behind card */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[480px] w-[480px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(0,200,255,0.12) 0%, rgba(16,43,64,0.12) 45%, transparent 72%)',
            }}
          />

          {/* Mobile Back Bar */}
          <div className="relative mb-8 flex items-center justify-between lg:hidden">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#00C8FF]" />
              <span>Overview</span>
            </button>
            <BrandLogo size="sm" />
          </div>

          {/* Glass Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel reticle-corners relative mx-auto w-full max-w-md p-7 sm:p-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#C5CDD5]/12 pb-5">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#00C8FF] uppercase">
                  <Lock className="h-3 w-3" />
                  <span>Secure Portal Sign-In</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[#F4F7FA] sm:text-3xl">
                  Welcome Back
                </h2>
              </div>
              <BrandLogo size="md" className="hidden sm:inline-flex" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-7 space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-rose-500/40 bg-rose-950/35 px-3.5 py-3 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label
                  htmlFor="login-email"
                  className="block font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase"
                >
                  Email Address
                </label>
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@company.com"
                  className="mt-2 w-full border border-[#C5CDD5]/18 bg-[#080B10]/90 px-4 py-3.5 text-sm text-[#F4F7FA] placeholder-[#8995A3]/55 transition-colors focus:border-[#00C8FF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="login-password"
                  className="block font-mono text-[10px] tracking-[0.2em] text-[#C5CDD5] uppercase"
                >
                  Password
                </label>
                <div className="relative mt-2">
                  <input
                    id="login-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (error) setError(null);
                    }}
                    placeholder="Enter password"
                    className="w-full border border-[#C5CDD5]/18 bg-[#080B10]/90 px-4 py-3.5 pr-11 text-sm text-[#F4F7FA] placeholder-[#8995A3]/55 transition-colors focus:border-[#00C8FF] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-[#8995A3] transition-colors hover:text-[#00C8FF]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-xs text-[#C5CDD5]/85">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                    className="h-3.5 w-3.5 accent-[#00C8FF]"
                  />
                  <span>Keep session active</span>
                </label>
                <span className="font-mono text-[10px] tracking-[0.14em] text-[#8995A3]">
                  PORTAL v1.0
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group relative flex w-full cursor-pointer items-center justify-center gap-3 bg-[#00C8FF] px-6 py-4 font-mono text-[11px] font-semibold tracking-[0.2em] text-[#080B10] uppercase transition-all duration-300 hover:bg-[#38d5ff] hover:shadow-[0_0_28px_rgba(0,200,255,0.4)] disabled:cursor-not-allowed disabled:opacity-65"
              >
                {submitting ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-[#080B10]/30 border-t-[#080B10]" />
                    <span>Authenticating…</span>
                  </>
                ) : (
                  <>
                    <span>Enter Project Showcase</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </>
                )}
              </button>
            </form>

            {/* Demo Access Helper */}
            <div className="mt-7 border border-[#00C8FF]/25 bg-[#102B40]/25 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#00C8FF] uppercase">
                  <Sparkles className="h-3 w-3" />
                  <span>Demo Portal Access</span>
                </div>
                <button
                  type="button"
                  onClick={fillDemo}
                  className="inline-flex cursor-pointer items-center gap-1 border border-[#00C8FF]/45 bg-[#080B10]/70 px-2.5 py-1 font-mono text-[9px] tracking-[0.16em] text-[#00C8FF] uppercase transition-colors hover:bg-[#00C8FF] hover:text-[#080B10]"
                >
                  <KeyRound className="h-2.5 w-2.5" />
                  <span>Auto-Fill</span>
                </button>
              </div>
              <div className="mt-2.5 space-y-1 font-mono text-[11px] text-[#C5CDD5]">
                <div>
                  Email: <span className="text-[#F4F7FA]">{DEMO_CREDENTIALS.email}</span>
                </div>
                <div>
                  Password: <span className="text-[#F4F7FA]">{DEMO_CREDENTIALS.password}</span>
                </div>
              </div>
              <p className="mt-2.5 flex items-start gap-1.5 text-[10px] leading-relaxed text-[#8995A3]">
                <ShieldCheck className="mt-0.5 h-3 w-3 shrink-0 text-[#00C8FF]/80" />
                <span>
                  Client-side demo authentication for preview. Connect your identity API before
                  production deployment.
                </span>
              </p>
            </div>
          </motion.div>

          {/* Footer line on mobile */}
          <div className="relative mt-8 text-center font-mono text-[10px] tracking-[0.16em] text-[#8995A3] lg:mt-6">
            {SITE_META.company}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
