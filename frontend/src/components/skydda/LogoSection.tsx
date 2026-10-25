import React from 'react';
import { LogoCloud } from '../ui/logo-cloud-2';

export function LogoSection() {
  return (
    <section className="relative w-full bg-zinc-900 py-16 md:py-24 border-b border-zinc-700/30">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="flex items-center gap-2.5 px-3.5 py-1.5 border border-zinc-700/80 bg-zinc-950/60">
            <span className="w-2 h-2 bg-amber-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
              Diagnostic &amp; Evaluation Architecture
            </span>
          </div>

          <h2 className="font-normal text-3xl md:text-4xl lg:text-5xl text-white tracking-tight text-balance">
            Engineered around real technical hiring rubrics—not guesswork
          </h2>

          <p className="text-sm md:text-base text-zinc-400 leading-relaxed max-w-2xl text-balance">
            No inflated vanity metrics. Every resume scan, skill gap audit, and practice challenge is evaluated directly against live job descriptions, ATS parsing rules, and 5-dimension code grading.
          </p>
        </div>

        <LogoCloud />
      </div>
    </section>
  );
}
