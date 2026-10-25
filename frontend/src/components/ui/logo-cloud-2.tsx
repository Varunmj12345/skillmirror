import React from 'react';
import Link from 'next/link';
import {
  Plus,
  Shield,
  Target,
  Code,
  Terminal,
  Cpu,
  Radio,
  Layers,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { cn } from '../../lib/utils';

type LogoCloudProps = React.ComponentProps<'div'>;

const PIPELINE_STAGES = [
  {
    step: 'STAGE 01',
    badge: 'PDF • DOCX • TXT',
    title: 'ATS Structural Parser',
    description:
      'Audits resume keyword density, impact quantification, and formatting hierarchy before automated screening filters reject your application.',
    metric: 'Instant ATS Score & Bullet Rewriter',
    href: '/resume',
    icon: Shield,
  },
  {
    step: 'STAGE 02',
    badge: 'LIVE JD MATCHER',
    title: 'Role & Skill Gap Matrix',
    description:
      'Compares your current skills against target role requirements or any pasted job description to surface critical missing competencies.',
    metric: 'Matched vs. Missing Skill Breakdown',
    href: '/skill-gap',
    icon: Target,
  },
  {
    step: 'STAGE 03',
    badge: '5D AUTO-GRADER',
    title: 'Targeted Coding & Gap Labs',
    description:
      'Synthesizes hands-on coding problems and guided labs around your exact deficits—graded across Correctness, Architecture, and Edge Cases.',
    metric: 'Browser IDE + GitHub Repo Audits',
    href: '/problems',
    icon: Code,
  },
  {
    step: 'STAGE 04',
    badge: 'VOICE + RUBRIC AI',
    title: 'Adaptive Mock Interviews',
    description:
      'Simulates role-calibrated technical, system design, and behavioral loops with live follow-up probing and STAR rubric scorecards.',
    metric: 'Per-Question Evaluation & Pace Telemetry',
    href: '/mock-interview',
    icon: Terminal,
  },
];

const PLATFORM_SPECS = [
  {
    label: 'AI INFERENCE ENGINE',
    value: 'Groq LPU™ • LLaMA 3.3 70B',
    subtext: 'Sub-second resume auditing, code grading & interview synthesis',
    icon: Cpu,
  },
  {
    label: 'LIVE MARKET FEEDS',
    value: 'Remotive • Adzuna • Arbeitnow',
    subtext: 'Real-time vacancy aggregation, demand velocity & salary bands',
    icon: Radio,
  },
  {
    label: 'PRACTICE & REPO SYNC',
    value: 'GitHub • Guided Labs • Freelancer',
    subtext: 'Real client briefs & repository architecture verification',
    icon: Layers,
  },
  {
    label: 'CALIBRATED TRACKS',
    value: '10+ Engineering Domains',
    subtext: 'Full-Stack, Backend, AI/ML, Cloud/DevOps, Data & Systems',
    icon: Compass,
  },
];

export function LogoCloud({ className, ...props }: LogoCloudProps) {
  return (
    <div
      className={cn(
        'relative grid grid-cols-1 border-x border-zinc-700/30 md:grid-cols-2 lg:grid-cols-4',
        className
      )}
      {...props}
    >
      {/* Top full-bleed architectural hairline */}
      <div className="-translate-x-1/2 -top-px pointer-events-none absolute left-1/2 w-screen border-t border-zinc-700/30" />

      {/* Row 1: 4 Interactive Diagnostic & Verification Stages */}
      {PIPELINE_STAGES.map((stage, idx) => {
        const Icon = stage.icon;
        const isLastInRow = idx === PIPELINE_STAGES.length - 1;

        return (
          <Link key={stage.step} href={stage.href}>
            <a
              className={cn(
                'group relative flex flex-col justify-between bg-zinc-900 p-6 md:p-7 border-b border-zinc-700/30 hover:bg-zinc-800/40 transition-colors cursor-pointer',
                !isLastInRow && 'lg:border-r',
                idx % 2 === 0 && 'md:border-r'
              )}
            >
              {/* Intersection Crosshairs */}
              {idx === 0 && (
                <Plus
                  className="-right-[12.5px] -bottom-[12.5px] hidden md:block absolute z-10 w-6 h-6 text-zinc-700/60"
                  strokeWidth={1}
                />
              )}
              {idx === 1 && (
                <Plus
                  className="-right-[12.5px] -bottom-[12.5px] hidden lg:block absolute z-10 w-6 h-6 text-zinc-700/60"
                  strokeWidth={1}
                />
              )}
              {idx === 2 && (
                <Plus
                  className="-right-[12.5px] -bottom-[12.5px] hidden md:block absolute z-10 w-6 h-6 text-zinc-700/60"
                  strokeWidth={1}
                />
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 border border-amber-500/30 bg-amber-500/10 flex items-center justify-center text-amber-500 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-[11px] font-mono font-semibold text-amber-500 tracking-wider">
                      {stage.step}
                    </span>
                  </div>

                  <span className="px-2 py-0.5 border border-zinc-700/80 bg-zinc-950/80 text-[10px] font-mono text-zinc-400">
                    {stage.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-medium text-white group-hover:text-amber-400 transition-colors flex items-center justify-between">
                    <span>{stage.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-300">
                <span className="truncate">{stage.metric}</span>
              </div>
            </a>
          </Link>
        );
      })}

      {/* Row 2: 4 Authentic Stack & Coverage Spec Strip */}
      {PLATFORM_SPECS.map((spec, idx) => {
        const Icon = spec.icon;
        const isLastInRow = idx === PLATFORM_SPECS.length - 1;

        return (
          <div
            key={spec.label}
            className={cn(
              'relative flex flex-col justify-center bg-zinc-950/40 px-6 py-5 border-b border-zinc-700/30 lg:border-b-0',
              !isLastInRow && 'lg:border-r',
              idx % 2 === 0 && 'md:border-r',
              idx >= 2 && 'md:border-b-0'
            )}
          >
            <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-zinc-500 mb-1.5">
              <Icon className="w-3.5 h-3.5 text-amber-500/80" />
              <span>{spec.label}</span>
            </div>
            <div className="text-sm font-mono font-medium text-zinc-200">
              {spec.value}
            </div>
            <div className="text-[11px] text-zinc-400 mt-1 leading-snug">
              {spec.subtext}
            </div>
          </div>
        );
      })}

      {/* Bottom full-bleed architectural hairline */}
      <div className="-translate-x-1/2 -bottom-px pointer-events-none absolute left-1/2 w-screen border-b border-zinc-700/30" />
    </div>
  );
}
