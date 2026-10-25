import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '../../lib/utils';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: '01',
    question: 'How do AI Credits and the Free, Plus, and Pro tiers work?',
    answer:
      'Every new account starts on the Free tier with 10 AI Credits. Browsing job intelligence, managing your profile, and tracking roadmaps are completely free. Credits are only consumed when running live Groq LLaMA 3.3 70B evaluations (such as ATS bullet rewrites, 5D code auto-grading, or AI mock interviews). In Demo Mode, you can switch between Free (10 credits), SkillMirror Plus (100 credits/mo), and SkillMirror Pro (Unlimited credits) with a single click—no payment card required.',
  },
  {
    id: '02',
    question: 'How does SkillMirror quantify technical skill gaps accurately?',
    answer:
      'SkillMirror compares your verified profile skills and uploaded resume against role-specific industry benchmarks or any live job description you paste. It breaks down your readiness into Matched, Partial, and Missing competencies and synthesizes targeted practice labs to close your exact gaps.',
  },
  {
    id: '03',
    question: 'What is the 5-Dimension AI Code Auto-Grader?',
    answer:
      'When you submit code in the Practice Studio or link a GitHub repository, our AI grader evaluates your work across five engineering dimensions: Correctness, Code Quality, Architecture, Edge-Case Resilience, and Production Readiness—giving you line-by-line actionable feedback.',
  },
  {
    id: '04',
    question: 'How do the AI Mock Interviews simulate real technical loops?',
    answer:
      'You can configure custom sessions by target role, difficulty, and interview format (Technical, System Design, Behavioral, or Mixed). The AI interviewer asks adaptive follow-up questions, tracks speaking pace and confidence telemetry, and generates a detailed STAR & technical rubric report.',
  },
  {
    id: '05',
    question: 'How does the ATS Resume Optimizer help prevent automated rejections?',
    answer:
      'Enterprise Applicant Tracking Systems parse resumes for role-specific keywords, measurable impact bullets, and clean section hierarchy. Our Resume Optimizer scores your PDF/DOCX upload against these criteria, rewrites weak bullet points with AI, and lets you export clean ATS-friendly templates.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>('01');

  const toggleQuestion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faq" className="w-full bg-zinc-900 py-24 md:py-32 border-b border-zinc-700/30">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Header */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex items-center gap-3 px-4 py-2 border border-zinc-700 bg-zinc-950/60 w-fit">
              <div className="w-2.5 h-2.5 bg-amber-500" />
              <span className="text-xs font-medium text-zinc-300 tracking-widest uppercase font-mono">
                FAQ
              </span>
            </div>

            <h2 className="text-balance text-4xl md:text-5xl font-normal text-white tracking-tight leading-[1.1]">
              {"Frequently Asked Questions".split(" ").map((word, i) => (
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

            <p className="text-balance text-zinc-400 text-sm md:text-base leading-relaxed">
              Everything you need to know about SkillMirror&apos;s AI credit system, 5-dimension code grading, mock interview simulations, and ATS optimization.
            </p>
          </div>

          {/* Right Column - Accordion Items */}
          <div className="lg:col-span-7 flex flex-col border border-zinc-800 bg-zinc-950/60 divide-y divide-zinc-800">
            {faqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  className={cn(
                    'transition-colors',
                    isOpen ? 'bg-zinc-900/50' : 'hover:bg-zinc-900/30'
                  )}
                >
                  <button
                    onClick={() => toggleQuestion(faq.id)}
                    className="w-full p-6 flex items-start justify-between text-left group gap-4"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-start gap-4">
                      <span
                        className={cn(
                          'text-xs font-mono font-bold mt-1 px-2 py-0.5 border',
                          isOpen
                            ? 'border-amber-500/40 bg-amber-500/10 text-amber-400'
                            : 'border-zinc-800 bg-zinc-950 text-zinc-500'
                        )}
                      >
                        {faq.id}
                      </span>
                      <span
                        className={cn(
                          'text-base md:text-lg font-medium transition-colors',
                          isOpen ? 'text-white' : 'text-zinc-300 group-hover:text-white'
                        )}
                      >
                        {faq.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={cn(
                        'w-5 h-5 shrink-0 text-zinc-400 transition-transform duration-300 mt-1',
                        isOpen && 'rotate-180 text-amber-500'
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-6 pl-16 text-zinc-400 text-sm md:text-base leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
