import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Brain, Shield, Zap, Compass, Code, TrendingUp, ArrowUpRight } from 'lucide-react';
import { Button } from '../ui/button';

interface FeatureItem {
  id: string;
  tag: string;
  href: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  highlight: string;
}

const DEFAULT_FEATURES: FeatureItem[] = [
  {
    id: '01',
    tag: '/skill-gap',
    href: '/skill-gap',
    icon: <Brain className="w-4 h-4" />,
    title: 'Skill Gap Analyzer & JD Matcher',
    description:
      'Compares your current proficiency against 10+ engineering tracks or any pasted job description to quantify Matched, Partial, and Missing skills.',
    highlight: 'Radar & Heatmap Diagnostics',
  },
  {
    id: '02',
    tag: '/resume',
    href: '/resume',
    icon: <Shield className="w-4 h-4" />,
    title: 'ATS Shield & Resume Optimizer',
    description:
      'Deep structural parser for PDF/DOCX resumes with keyword frequency scoring, AI bullet-point rewriting, and ATS-ready resume builder templates.',
    highlight: 'Analyze + WYSIWYG Builder Modes',
  },
  {
    id: '03',
    tag: '/mock-interview',
    href: '/mock-interview',
    icon: <Zap className="w-4 h-4" />,
    title: 'AI Mock Interview Studio',
    description:
      'Role-calibrated Technical, System Design, and Behavioral interviews with adaptive AI follow-ups, voice pace telemetry, and STAR scorecards.',
    highlight: 'Per-Question Rubric Grading',
  },
  {
    id: '04',
    tag: '/roadmap',
    href: '/roadmap',
    icon: <Compass className="w-4 h-4" />,
    title: 'Dynamic Roadmap Synthesizer',
    description:
      'Generates multi-phase curriculum roadmaps (Foundation → Core → Advanced → Capstone) with integrated YouTube modules and barrier quizzes.',
    highlight: 'Milestone & Video Progress Tracking',
  },
  {
    id: '05',
    tag: '/problems',
    href: '/problems',
    icon: <Code className="w-4 h-4" />,
    title: 'Practice Studio & 5D Auto-Grader',
    description:
      'Solve targeted gap challenges, Coursera-style guided skill labs, and live Freelancer briefs—evaluated across 5 production-readiness dimensions.',
    highlight: 'Browser IDE + GitHub Repo Audits',
  },
  {
    id: '06',
    tag: '/job-intelligence',
    href: '/job-intelligence',
    icon: <TrendingUp className="w-4 h-4" />,
    title: 'Live Job Market Intelligence',
    description:
      'Real-time vacancy aggregation across Remotive, Adzuna, and Arbeitnow with salary band trajectories, tech stack velocity, and match scores.',
    highlight: 'Live Multi-Source Career Scout',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: 'easeOut' },
  },
};

export function FeaturesSection() {
  return (
    <section id="features" className="w-full bg-zinc-900 py-24 border-b border-zinc-700/30">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-6 mb-14"
        >
          <div className="flex items-center gap-3 px-4 py-2 border border-zinc-700 bg-zinc-950/60 w-fit">
            <div className="w-2.5 h-2.5 bg-amber-500" />
            <span className="text-xs font-medium text-zinc-300 tracking-widest uppercase font-mono">
              Platform Capabilities
            </span>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-balance text-white text-4xl md:text-5xl lg:text-6xl font-normal leading-[1.1] max-w-[720px] tracking-tight">
              {"Built for the High-Stakes Technical Market".split(" ").map((word, i) => (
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

            <p className="text-zinc-400 text-sm md:text-base max-w-md leading-relaxed">
              Six tightly integrated workspaces that connect your resume diagnostics directly to hands-on coding practice and interview readiness.
            </p>
          </div>
        </motion.div>

        {/* Features Architectural Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14"
        >
          {DEFAULT_FEATURES.map((feature) => (
            <Link key={feature.id} href={feature.href}>
              <motion.a
                variants={itemVariants}
                className="group p-7 border border-zinc-800 bg-zinc-950/70 hover:border-amber-500/50 hover:bg-zinc-950 transition-all flex flex-col justify-between cursor-pointer"
              >
                <div>
                  {/* Top Bar: Icon + Route Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 border border-amber-500/40 bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-zinc-950 transition-colors">
                        {feature.icon}
                      </div>
                      <span className="text-xs font-mono font-bold text-zinc-500">
                        MODULE // {feature.id}
                      </span>
                    </div>

                    <span className="px-2 py-0.5 border border-zinc-800 bg-zinc-900 text-[11px] font-mono text-zinc-400 group-hover:border-amber-500/30 group-hover:text-amber-400 transition-colors">
                      {feature.tag}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h4 className="text-white text-lg font-medium tracking-tight group-hover:text-amber-400 transition-colors flex items-center justify-between">
                    <span>{feature.title}</span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-600 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                  </h4>
                  <p className="text-zinc-400 text-sm leading-relaxed mt-2.5">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Telemetry Tag */}
                <div className="mt-6 pt-3.5 border-t border-zinc-800/80 flex items-center justify-between text-xs font-mono text-zinc-300">
                  <span>{feature.highlight}</span>
                  <span className="text-[10px] uppercase text-amber-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    Open →
                  </span>
                </div>
              </motion.a>
            </Link>
          ))}
        </motion.div>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/dashboard">
            <Button size="lg" className="w-full sm:w-auto bg-white text-zinc-950 hover:bg-zinc-200 px-8">
              Explore All Modules
            </Button>
          </Link>
          <a href="#pricing">
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-zinc-700 text-white hover:bg-zinc-800 bg-transparent px-8"
            >
              Compare Credit Plans
            </Button>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
