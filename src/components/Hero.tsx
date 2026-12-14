import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Sparkles, User } from 'lucide-react';

interface HeroProps {
  onContactClick: (projectType?: string) => void;
  onAboutMeClick: () => void;
}

const trustMetrics = [
  { value: 'Full-Stack', label: 'Web & AI Engineering', sub: 'Production Applications' },
  { value: '16+', label: 'Interactive Web Apps', sub: 'Delivered on Contract' },
  { value: '48h', label: 'First Working Preview', sub: 'Before You Commit' },
  { value: '1-on-1', label: 'Direct Engineer Access', sub: 'No Middlemen' },
];

export default function Hero({ onContactClick, onAboutMeClick }: HeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const ySwagath = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const yReddy = useTransform(scrollYProgress, [0, 1], [0, 30]);
  const opacityText = useTransform(scrollYProgress, [0, 0.4], [0.12, 0]);

  return (
    <div
      id="hero"
      ref={containerRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-[#F5F5F7] pt-24 pb-16 overflow-hidden"
    >
      {/* Background SWAGATH */}
      <motion.div
        style={{ y: ySwagath, opacity: opacityText }}
        className="relative z-0 -mb-[3vw] sm:-mb-[2vw] mr-[12vw] pointer-events-none select-none"
      >
        <h1
          className="text-[14vw] sm:text-[8vw] font-bold tracking-tighter leading-none text-[#121212] uppercase"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          SWAGATH
        </h1>
      </motion.div>

      {/* Foreground Content Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[94%] sm:max-w-2xl md:max-w-3xl lg:max-w-5xl px-2 sm:px-4"
      >
        <div className="backdrop-blur-3xl bg-white/92 border border-white/80 rounded-[2rem] sm:rounded-[2.5rem] p-7 sm:p-11 md:p-14 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] relative overflow-hidden">
          {/* Top Role & About Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#F5F5F7] rounded-full border border-gray-200/80 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-[#121212]">
                Full-Stack &amp; AI Engineer
              </span>
            </div>

            <button
              onClick={onAboutMeClick}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#475569] hover:text-[#121212] hover:bg-[#F5F5F7] border border-gray-200/70 transition-colors"
            >
              <User size={13} />
              <span>About Swagath</span>
            </button>
          </div>

          {/* Sharp Outcome Headline */}
          <h2
            className="text-2xl sm:text-4xl md:text-5xl font-light leading-[1.2] tracking-tight mb-5 text-[#121212]"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Websites, business apps &amp; AI automations built to production standards.
          </h2>

          <p className="text-base sm:text-lg text-[#475569] font-normal leading-relaxed mb-9 max-w-3xl">
            I&apos;m a <span className="text-[#121212] font-medium">Full-Stack &amp; AI Engineer</span>{' '}
            building production web applications, intelligent automations, and custom business
            software. From fast websites that bring in leads to internal tools that cut out manual
            work, everything is built to be reliable and easy to use.
          </p>

          {/* Focused CTA Row */}
          <div className="flex flex-col sm:flex-row gap-3.5 items-stretch sm:items-center mb-10">
            <button
              onClick={() => onContactClick()}
              className="w-full sm:w-auto px-8 py-4 bg-[#121212] text-white rounded-full font-medium transition-all duration-300 hover:shadow-xl hover:bg-black inline-flex items-center justify-center gap-2"
            >
              <span>Request a Free 48h Preview</span>
              <ArrowRight size={17} />
            </button>

            <button
              onClick={() =>
                document.getElementById('client-work')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="w-full sm:w-auto px-8 py-4 bg-[#F5F5F7] text-[#121212] rounded-full font-medium border border-gray-200 hover:bg-gray-200/70 transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <Sparkles size={16} />
              <span>Explore Case Studies &amp; Live Demos</span>
            </button>
          </div>

          {/* Grounded Proof Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 pt-7 border-t border-gray-100">
            {trustMetrics.map((m) => (
              <div key={m.label} className="text-left">
                <div
                  className="text-2xl sm:text-3xl font-bold text-[#121212] tracking-tight"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {m.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[#121212] mt-0.5">
                  {m.label}
                </div>
                <div className="text-[11px] text-[#64748B]">{m.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Background REDDY */}
      <motion.div
        style={{ y: yReddy, opacity: opacityText }}
        className="relative z-0 -mt-[3vw] sm:-mt-[2vw] ml-[12vw] pointer-events-none select-none"
      >
        <h1
          className="text-[14vw] sm:text-[8vw] font-bold tracking-tighter leading-none text-[#121212] uppercase"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          REDDY
        </h1>
      </motion.div>
    </div>
  );
}
