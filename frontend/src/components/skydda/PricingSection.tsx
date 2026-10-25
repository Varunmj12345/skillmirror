import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle2, Sparkles, Zap, Shield, ArrowRight, Terminal } from 'lucide-react';
import { cn } from '../../lib/utils';
import { Button } from '../ui/button';

interface PricingPlan {
  id: string;
  tierLabel: string;
  name: string;
  priceMonthly: number;
  priceYearly: number;
  creditsBadge: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
  highlightColor: 'zinc' | 'amber' | 'emerald';
  icon: React.ComponentType<{ className?: string }>;
}

const plans: PricingPlan[] = [
  {
    id: 'free',
    tierLabel: 'STARTER TIER',
    name: 'Free',
    priceMonthly: 0,
    priceYearly: 0,
    creditsBadge: '10 AI CREDITS LIMIT',
    description:
      'Essential resume diagnostics, skill gap mapping, and standard practice problems to jumpstart your technical prep.',
    features: [
      '10 Free AI Credits included on signup',
      'Resume Upload (PDF/DOCX) & ATS Score',
      'Skill Gap Analyzer & Live JD Matcher',
      'Standard Coding Practice Problems',
      'Live Job Market Intelligence Feed',
      '3-Step Career Onboarding & Readiness Score',
    ],
    cta: 'Start Free (10 Credits)',
    highlightColor: 'zinc',
    icon: Terminal,
  },
  {
    id: 'plus',
    tierLabel: 'MOST POPULAR',
    name: 'SkillMirror Plus',
    priceMonthly: 499,
    priceYearly: 399,
    creditsBadge: '100 AI CREDITS / MONTH',
    description:
      'Full-cycle skill acceleration with Coursera-style guided labs, voice AI mock interviews, and dynamic roadmaps.',
    features: [
      '100 AI Credits / month (1-click refill in Demo)',
      'Coursera-Style Guided Skill Labs & Hints',
      'AI Mock Interviews with Voice & STAR Rubrics',
      'Dynamic Multi-Phase Career Roadmaps',
      'Full ATS Bullet Rewriter & Resume Templates',
      'Freelancer.com Live Client Challenge Sync',
    ],
    cta: 'Activate Plus (Demo)',
    popular: true,
    highlightColor: 'amber',
    icon: Zap,
  },
  {
    id: 'pro',
    tierLabel: 'POWER ENGINEER',
    name: 'SkillMirror Pro',
    priceMonthly: 999,
    priceYearly: 799,
    creditsBadge: 'UNLIMITED AI CREDITS',
    description:
      'Unrestricted 5-dimension AI code grading, GitHub repo audits, and career digital twin telemetry for intensive prep.',
    features: [
      'Unlimited AI Credits (Zero rate-limiting)',
      '5-Dimension Autonomous AI Code Auto-Grader',
      'GitHub Repository & Architecture Audits',
      'Career Digital Twin & Readiness Simulation',
      '24/7 Sentinel AI Architect Copilot Access',
      'Priority Multi-Source Job Scout & Smart Alerts',
    ],
    cta: 'Activate Pro (Demo)',
    highlightColor: 'emerald',
    icon: Shield,
  },
];

const CREDIT_COSTS = [
  { action: 'ATS Resume Audit & Rewriter', cost: '1 Credit' },
  { action: 'Guided Lab / Gap Synthesis', cost: '1 Credit' },
  { action: '5D AI Code Auto-Grader', cost: '1 Credit' },
  { action: 'AI Mock Interview Session', cost: '2 Credits' },
];

export function PricingSection() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="relative w-full bg-zinc-900 py-24 md:py-32 border-b border-zinc-700/30 overflow-hidden">
      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272a18_1px,transparent_1px),linear-gradient(to_bottom,#27272a18_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        {/* Header Row */}
        <div className="mb-14 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-4 max-w-2xl">
            <div className="flex items-center gap-3 px-4 py-2 border border-zinc-700 bg-zinc-950/60 w-fit">
              <div className="w-2.5 h-2.5 bg-amber-500" />
              <span className="text-xs font-medium text-zinc-300 tracking-widest uppercase font-mono">
                AI Credits &amp; Subscription Tiers
              </span>
            </div>

            <h2 className="text-balance text-4xl md:text-5xl lg:text-6xl tracking-tight leading-[1.1] font-normal text-white">
              {"Simple, Credit-Powered Career Plans".split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ filter: "blur(10px)", opacity: 0 }}
                  whileInView={{ filter: "blur(0px)", opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="inline-block mr-[0.25em]"
                >
                  {word}
                </motion.span>
              ))}
            </h2>

            <p className="text-balance text-zinc-400 text-base md:text-lg leading-relaxed">
              Every new account starts with <span className="text-white font-medium">10 free AI credits</span>. Switch between <span className="text-zinc-200 font-mono text-sm">Free</span>, <span className="text-amber-400 font-mono text-sm">Plus</span>, or <span className="text-emerald-400 font-mono text-sm">Pro</span> anytime in 1-click demo mode—no payment card required.
            </p>
          </div>

          {/* Billing Interval Toggle */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="inline-flex items-center border border-zinc-700 bg-zinc-950 p-1">
              <button
                type="button"
                onClick={() => setIsYearly(false)}
                className={cn(
                  'px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors',
                  !isYearly ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                )}
              >
                Monthly
              </button>
              <button
                type="button"
                onClick={() => setIsYearly(true)}
                className={cn(
                  'px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors flex items-center gap-2',
                  isYearly ? 'bg-amber-500 text-zinc-950 font-bold' : 'text-zinc-400 hover:text-white'
                )}
              >
                <span>Annual</span>
                <span
                  className={cn(
                    'text-[10px] font-mono px-1.5 py-0.5 border',
                    isYearly
                      ? 'bg-zinc-950 text-amber-400 border-zinc-950'
                      : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
                  )}
                >
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Demo Mode Callout Strip */}
        <div className="mb-8 p-4 border border-amber-500/30 bg-amber-500/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3">
            <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider bg-amber-500 text-zinc-950 shrink-0 mt-0.5 sm:mt-0">
              DEMO / TESTING MODE
            </span>
            <p className="text-xs sm:text-sm text-zinc-300 font-mono">
              Instant 1-click tier switching &amp; free credit refills are unlocked inside the dashboard for evaluation.
            </p>
          </div>
          <Link href="/dashboard">
            <a className="text-xs font-mono font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider flex items-center gap-1.5 shrink-0">
              <span>Test in Dashboard</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </Link>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => {
            const Icon = plan.icon;
            const displayPrice = isYearly ? plan.priceYearly : plan.priceMonthly;

            return (
              <div
                key={plan.id}
                className={cn(
                  'relative flex flex-col justify-between p-8 md:p-9 transition-all duration-300',
                  plan.popular
                    ? 'bg-zinc-950 border-2 border-amber-500 shadow-[0_0_50px_-15px_rgba(245,158,11,0.2)]'
                    : 'bg-zinc-950/80 border border-zinc-700/60 hover:border-zinc-500'
                )}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-8 bg-amber-500 text-zinc-950 text-[10px] font-bold font-mono tracking-widest uppercase px-3 py-1">
                    MOST POPULAR • RECOMMENDED
                  </div>
                )}

                <div>
                  {/* Tier Top Bar */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div
                        className={cn(
                          'w-7 h-7 flex items-center justify-center border',
                          plan.popular
                            ? 'border-amber-500/50 bg-amber-500/15 text-amber-400'
                            : plan.id === 'pro'
                            ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400'
                            : 'border-zinc-700 bg-zinc-900 text-zinc-300'
                        )}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span
                        className={cn(
                          'text-[11px] font-mono font-bold uppercase tracking-widest',
                          plan.popular
                            ? 'text-amber-400'
                            : plan.id === 'pro'
                            ? 'text-emerald-400'
                            : 'text-zinc-400'
                        )}
                      >
                        {plan.tierLabel}
                      </span>
                    </div>

                    {plan.priceMonthly > 0 && (
                      <span className="text-[10px] font-mono px-2 py-0.5 border border-zinc-700 bg-zinc-900 text-zinc-300 uppercase">
                        1-CLICK DEMO
                      </span>
                    )}
                  </div>

                  {/* Plan Title & Description */}
                  <h3 className="text-2xl font-normal text-white tracking-tight">{plan.name}</h3>
                  <p className="text-xs md:text-sm text-zinc-400 mt-2 leading-relaxed min-h-[42px]">
                    {plan.description}
                  </p>

                  {/* Price Display */}
                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl md:text-5xl font-light text-white tracking-tight font-mono">
                      ₹{displayPrice}
                    </span>
                    <div className="flex flex-col">
                      <span className="text-xs font-mono text-zinc-400 uppercase">
                        {plan.priceMonthly === 0
                          ? '/ month (forever free)'
                          : `/ month ${isYearly ? '(billed yearly)' : '(demo mode)'}`}
                      </span>
                    </div>
                  </div>

                  {/* AI Credits Capacity Pill */}
                  <div
                    className={cn(
                      'mt-5 px-3.5 py-2.5 border flex items-center justify-between text-xs font-mono',
                      plan.popular
                        ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                        : plan.id === 'pro'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                        : 'border-zinc-800 bg-zinc-900/90 text-zinc-300'
                    )}
                  >
                    <span className="flex items-center gap-2 font-bold">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{plan.creditsBadge}</span>
                    </span>
                    <span className="text-[10px] uppercase opacity-80">
                      {plan.id === 'pro' ? 'NO CAP' : 'INCLUDED'}
                    </span>
                  </div>

                  {/* Divider */}
                  <div className="my-6 h-px bg-zinc-800/90" />

                  {/* Features List */}
                  <div className="space-y-3">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-zinc-500">
                      What&apos;s Included:
                    </div>
                    <ul className="space-y-3">
                      {plan.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-xs md:text-sm text-zinc-300">
                          <CheckCircle2
                            className={cn(
                              'w-4 h-4 shrink-0 mt-0.5',
                              plan.id === 'pro' ? 'text-emerald-400' : 'text-amber-500'
                            )}
                          />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Card Action Button */}
                <div className="mt-8 pt-6 border-t border-zinc-800/80">
                  <Link href={plan.id === 'free' ? '/signup' : `/signup?plan=${plan.id}`}>
                    <Button
                      variant={plan.popular ? 'white' : 'outline'}
                      size="lg"
                      className={cn(
                        'w-full text-xs font-mono font-bold uppercase tracking-wider',
                        plan.popular
                          ? 'bg-amber-500 text-zinc-950 hover:bg-amber-400 border-amber-500'
                          : plan.id === 'pro'
                          ? 'border-emerald-500/50 text-emerald-300 hover:bg-emerald-500 hover:text-zinc-950'
                          : 'border-zinc-700 text-white hover:bg-zinc-800'
                      )}
                    >
                      <span>{plan.cta}</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Credit Transparency Strip */}
        <div className="mt-10 border border-zinc-800 bg-zinc-950/90 p-5 md:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 bg-amber-500" />
                <span>HOW AI CREDITS WORK</span>
              </div>
              <p className="text-xs text-zinc-400">
                Standard browsing, manual skill tracking, and roadmaps are always free. Credits are only used when invoking live Groq LLaMA 3.3 70B inference:
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {CREDIT_COSTS.map((item) => (
                <div
                  key={item.action}
                  className="px-3 py-2 border border-zinc-800 bg-zinc-900/70 flex flex-col justify-between"
                >
                  <span className="text-[10px] font-mono text-zinc-400 leading-tight">
                    {item.action}
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400 mt-1">
                    {item.cost}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
