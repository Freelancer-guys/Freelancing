import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Mail, Linkedin, Instagram, Copy, Check, ArrowRight } from 'lucide-react';

interface ContactSectionProps {
  onContactClick: (projectType?: string) => void;
}

export default function ContactSection({ onContactClick }: ContactSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('swagathreddykasula@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="py-24 px-6 md:px-12 lg:px-24 bg-[#F5F5F7]">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3">
            Fast 12-Hour Response
          </span>
          <h2
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight text-[#121212]"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Get in Touch
          </h2>
          <p className="text-lg sm:text-xl text-[#475569] mb-10 leading-relaxed">
            Tell me what you’re trying to build or automate. I’ll reply within 12 hours, and can
            prepare a quick 48-hour preview for serious projects.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
            <motion.button
              onClick={() => onContactClick()}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full sm:w-auto px-9 py-4 bg-[#121212] text-white rounded-full font-medium tracking-wide hover:bg-black transition-all duration-300 hover:shadow-xl inline-flex items-center justify-center gap-2"
            >
              <span>Request a 48h Preview</span>
              <ArrowRight size={17} />
            </motion.button>

            <motion.button
              onClick={handleCopyEmail}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="w-full sm:w-auto px-7 py-4 bg-white text-[#121212] rounded-full font-medium border border-gray-200 hover:bg-gray-100 transition-all inline-flex items-center justify-center gap-2 shadow-sm"
            >
              {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
              <span>{copied ? 'Email Copied!' : 'swagathreddykasula@gmail.com'}</span>
            </motion.button>
          </div>

          {/* Direct Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="mailto:swagathreddykasula@gmail.com"
              className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-100 text-[#121212] rounded-full text-xs font-semibold shadow-sm border border-gray-200 transition-all"
            >
              <Mail size={14} />
              <span>Open Mail App</span>
            </a>
            <a
              href="https://linkedin.com/in/swagathreddykasula"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0A66C2] hover:bg-[#084e96] text-white rounded-full text-xs font-semibold shadow-sm transition-all"
            >
              <Linkedin size={14} />
              <span>LinkedIn</span>
            </a>
            <a
              href="https://www.instagram.com/_swagathreddy/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-gray-100 text-[#121212] rounded-full text-xs font-semibold shadow-sm border border-gray-200 transition-all"
            >
              <Instagram size={14} />
              <span>Instagram</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
