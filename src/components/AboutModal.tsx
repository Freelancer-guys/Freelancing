import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContactClick: (projectType?: string) => void;
}

const highlights = [
  'Full-Stack & AI Engineer shipping production web apps and AI-powered systems end to end',
  'Experience building intelligent business workflows, automation pipelines, and custom internal tools',
  'Delivered 16+ interactive browser learning games and web modules on contract',
  'Available for direct client builds and ongoing agency engineering partnerships',
];

export default function AboutModal({ isOpen, onClose, onContactClick }: AboutModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl z-10 bg-white rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div className="sticky top-0 bg-white px-6 py-5 border-b border-gray-200 flex items-center justify-between z-10">
              <div>
                <h3
                  className="text-2xl font-bold tracking-tight text-[#121212]"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  About Swagath Reddy
                </h3>
                <p className="text-xs text-[#64748B] font-medium mt-0.5">
                  Full-Stack &amp; AI Engineer · Building Globally
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-6 text-[#475569] leading-relaxed overflow-y-auto">
              <p className="text-base text-[#121212]">
                I&apos;m a <span className="font-semibold">Full-Stack &amp; AI Engineer</span> focused on
                turning slow, manual processes into fast, reliable web products and practical
                automations.
              </p>

              <p className="text-sm sm:text-base">
                Day to day, I work across the full development lifecycle building scalable business
                applications, AI-driven workflows, and production software. Alongside that, I work
                directly with businesses and agencies on custom websites, interactive browser apps,
                and automated quoting systems.
              </p>

              <div className="bg-[#F5F5F7] rounded-2xl p-5 space-y-3 border border-gray-200/70">
                <div className="text-xs font-bold uppercase tracking-widest text-[#64748B]">
                  Experience &amp; Focus
                </div>
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-sm text-[#121212]">
                    <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-end">
                <button
                  onClick={() => {
                    onClose();
                    onContactClick();
                  }}
                  className="px-6 py-3.5 bg-[#121212] text-white rounded-full text-sm font-medium hover:bg-black transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>Discuss a Project</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
