import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Code2, Clock } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Clock,
    title: '48-Hour Working Preview',
    description:
      'Before any big commitment, you get a real clickable homepage prototype or workflow plan tailored to your business, with zero guesswork.',
  },
  {
    step: '02',
    icon: Code2,
    title: 'Build With Live Staging Links',
    description:
      'You test progress directly in your browser every few days and speak 1-on-1 with the engineer writing the code, with no agency runaround.',
  },
  {
    step: '03',
    icon: ShieldCheck,
    title: 'Clean Launch & Full Handover',
    description:
      'Custom domain setup, mobile speed optimization, SEO metadata, and clean source code ownership, plus post-launch support.',
  },
];

const guarantees = [
  {
    icon: Zap,
    title: 'Fast Mobile Performance',
    text: 'Lightweight React & TypeScript builds engineered to load fast and convert mobile visitors.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Hidden Bloat',
    text: 'No bloated page builders or locked-in subscriptions. You own your codebase and domain.',
  },
];

export default function WhyMe() {
  return (
    <section id="why-me" className="py-24 bg-white px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 md:mb-18">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3">
              Zero-Risk Delivery
            </span>
            <h2
              className="text-4xl md:text-6xl font-bold tracking-tight mb-4 text-[#121212]"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              How We Work Together
            </h2>
            <p className="text-lg md:text-xl text-[#475569] leading-relaxed">
              Hiring a remote developer shouldn’t feel risky. Every project follows a clear,
              milestone-driven workflow from preview to launch.
            </p>
          </div>
        </div>

        {/* 3-Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
          {steps.map((item, index) => (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#F5F5F7] rounded-[2rem] p-7 sm:p-8 border border-gray-200/70 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="p-3 bg-white rounded-2xl text-[#121212] shadow-sm border border-gray-100">
                    <item.icon size={24} strokeWidth={1.75} />
                  </div>
                  <span
                    className="text-sm font-bold tracking-widest text-[#94A3B8]"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    STEP {item.step}
                  </span>
                </div>
                <h3
                  className="text-2xl font-bold mb-3 tracking-tight text-[#121212]"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {item.title}
                </h3>
                <p className="text-[#475569] leading-relaxed text-sm sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Compact Assurance Strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {guarantees.map((g) => (
            <div
              key={g.title}
              className="flex items-start gap-4 p-6 rounded-3xl bg-white border border-gray-200/80 shadow-sm"
            >
              <div className="p-2.5 rounded-xl bg-[#121212] text-white flex-shrink-0">
                <g.icon size={18} />
              </div>
              <div>
                <h4 className="font-bold text-base text-[#121212] mb-1">{g.title}</h4>
                <p className="text-sm text-[#475569] leading-relaxed">{g.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
