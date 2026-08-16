import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Bot, ArrowRight, CheckCircle2 } from 'lucide-react';

interface ServicesProps {
  onContactClick: () => void;
}

export default function Services({ onContactClick }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={ref} className="py-24 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight"
              style={{ fontFamily: 'Georgia, serif' }}>
            Services
          </h2>
          <p className="text-xl text-[#475569] leading-relaxed">
            Websites and intelligent solutions built around your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Pillar 1: Web Development */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#F5F5F7] rounded-[2.5rem] p-8 sm:p-10 md:p-12 border border-gray-200/80 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3.5 bg-white rounded-2xl shadow-sm text-[#121212]">
                  <Globe size={26} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#475569] bg-white/80 px-3 py-1 rounded-full border border-gray-200">
                  Web & Software
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-[#121212]"
                  style={{ fontFamily: 'Georgia, serif' }}>
                Web Development
              </h3>
              
              <p className="text-[#475569] text-base md:text-lg mb-8 leading-relaxed">
                Professional websites and custom web solutions designed to support your business and its goals.
              </p>

              <div className="space-y-6 mb-10">
                {/* Sub-service 1 */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-black" />
                    <h4 className="text-xl font-bold text-[#121212]" style={{ fontFamily: 'Georgia, serif' }}>
                      Business Websites
                    </h4>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Modern, responsive websites for businesses, professionals, and organizations — from landing pages to complete corporate websites.
                  </p>
                </div>

                {/* Sub-service 2 */}
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-black" />
                    <h4 className="text-xl font-bold text-[#121212]" style={{ fontFamily: 'Georgia, serif' }}>
                      Custom Web Solutions
                    </h4>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Full-stack web applications, dashboards, portals, and tailored digital systems built around your specific requirements.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onContactClick}
              className="w-full py-4 px-8 bg-[#121212] text-white rounded-full font-medium flex items-center justify-center gap-2 group-hover:bg-black transition-all shadow-md"
            >
              <span>Discuss Your Project</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Pillar 2: AI Development */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#121212] text-white rounded-[2.5rem] p-8 sm:p-10 md:p-12 border border-[#121212] shadow-2xl flex flex-col justify-between group hover:shadow-2xl transition-all"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3.5 bg-white/10 backdrop-blur-md rounded-2xl text-white">
                  <Bot size={26} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-gray-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  AI & Automation
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white"
                  style={{ fontFamily: 'Georgia, serif' }}>
                AI Development
              </h3>
              
              <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
                Practical AI solutions that automate workflows, improve customer experiences, and make business processes more efficient.
              </p>

              <div className="space-y-6 mb-10">
                {/* Sub-service 1 */}
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-white" />
                    <h4 className="text-xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                      AI Automation
                    </h4>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Automate repetitive processes, connect your tools, and build intelligent workflows that reduce manual work.
                  </p>
                </div>

                {/* Sub-service 2 */}
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-white" />
                    <h4 className="text-xl font-bold text-white" style={{ fontFamily: 'Georgia, serif' }}>
                      AI Services
                    </h4>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Custom AI-powered applications, assistants, knowledge systems, and intelligent features built around your business needs.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={onContactClick}
              className="w-full py-4 px-8 bg-white text-[#121212] rounded-full font-medium flex items-center justify-center gap-2 group-hover:bg-gray-100 transition-all shadow-md"
            >
              <span>Discuss an AI Project</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
