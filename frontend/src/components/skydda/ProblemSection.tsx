import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { AlertTriangle, Shield, TrendingUp, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

const PROBLEM_STATS = [
  {
    code: 'RISK // 01',
    stat: '85%',
    label: 'Auto-Rejected by ATS Filters',
    detail:
      'Enterprise parsers discard qualified resumes due to missing semantic keywords and unquantified impact bullets before a human ever reads them.',
    icon: AlertTriangle,
  },
  {
    code: 'RISK // 02',
    stat: '68%',
    label: 'Blind to Role-Specific Skill Gaps',
    detail:
      'Candidates grind generic coding problems while missing the exact architectural, cloud, or framework competencies required by their target role.',
    icon: Shield,
  },
  {
    code: 'ALPHA // 03',
    stat: '3.2x',
    label: 'Higher Interview Conversion',
    detail:
      'Engineers who align their resume tokens, practice labs, and mock interview rubrics to live job descriptions convert interviews over 3x faster.',
    icon: TrendingUp,
  },
];

export function ProblemSection() {
  return (
    <section id="problem" className="relative w-full bg-zinc-900 py-24 md:py-32 border-b border-zinc-700/30">
      {/* Grain texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><filter id=\"noise\"><feTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" result=\"noise\" /></filter><rect width=\"100\" height=\"100\" filter=\"url(%23noise)\" fill=\"%23ffffff\"/></svg>')",
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-center px-6 md:px-12 lg:px-16">
        <div className="space-y-8 text-center flex flex-col items-center max-w-4xl">
          {/* Section Indicator */}
          <div className="flex items-center gap-3 px-4 py-2 border border-zinc-700 bg-zinc-950/60 w-fit">
            <div className="w-2.5 h-2.5 bg-amber-500" />
            <span className="text-xs font-medium text-zinc-300 tracking-widest uppercase font-mono">
              The Problem
            </span>
          </div>

          {/* Heading */}
          <h2 className="text-balance text-4xl font-normal tracking-tight text-white md:text-5xl lg:text-6xl">
            {"The Career Perimeter Has Dissolved".split(" ").map((word, i) => (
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

          {/* Paragraph */}
          <p className="text-balance text-base md:text-lg leading-relaxed text-zinc-400 max-w-2xl">
            Traditional resumes and passive job boards were engineered for a static era. Today, automated ATS screening algorithms filter out applicants in milliseconds, while technical interview bars shift constantly. You don&apos;t need higher application volume—you need sharper diagnostics.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:justify-center w-full sm:w-auto">
            <Link href="/skill-gap">
              <Button size="lg" className="w-full sm:w-auto bg-white text-zinc-950 hover:bg-zinc-200 px-8">
                <span>Analyze Your Skill Gaps</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>
            <a href="#telemetry">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-zinc-700 text-white hover:bg-zinc-800 px-8"
              >
                View Live Telemetry
              </Button>
            </a>
          </div>
        </div>

        {/* 3-Column Architectural Breakdown Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {PROBLEM_STATS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.code}
                className="p-6 md:p-7 border border-zinc-800 bg-zinc-950/70 hover:border-zinc-600 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 mb-4">
                    <span>[ {item.code} ]</span>
                    <Icon className="w-4 h-4 text-amber-500" />
                  </div>
                  <div className="text-4xl font-mono font-bold text-white tracking-tight">
                    {item.stat}
                  </div>
                  <h3 className="text-base font-medium text-amber-400 mt-1.5">
                    {item.label}
                  </h3>
                  <p className="text-xs md:text-sm text-zinc-400 mt-2.5 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
