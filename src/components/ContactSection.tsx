import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Linkedin, Instagram } from 'lucide-react';

interface ContactSectionProps {
  onContactClick: () => void;
}

export default function ContactSection({ onContactClick }: ContactSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="py-24 px-6 md:px-12 lg:px-24 bg-[#F5F5F7]">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
              style={{ fontFamily: 'Georgia, serif' }}>
            Get in Touch
          </h2>
          <p className="text-xl text-[#475569] mb-10 tracking-wide" style={{ letterSpacing: '0.05em' }}>
            Have a project in mind? Let's build something great together.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <motion.button
              onClick={onContactClick}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="w-full sm:w-auto px-10 py-4 bg-[#121212] text-white rounded-full font-medium tracking-wide hover:bg-[#2a2a2a] transition-all duration-300 hover:shadow-xl hover:scale-105"
              style={{ letterSpacing: '0.05em' }}
            >
              Let's Talk
            </motion.button>
          </div>

          {/* Quick Direct Links */}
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
              <span>Email</span>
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
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:opacity-90 text-white rounded-full text-xs font-semibold shadow-sm transition-all"
            >
              <Instagram size={14} />
              <span>Instagram DM</span>
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
