import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Globe, Bot, ArrowRight, CheckCircle2, Briefcase } from 'lucide-react';

interface ServicesProps {
  onContactClick: (projectType?: string) => void;
}

export default function Services({ onContactClick }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" ref={ref} className="py-24 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center max-w-3xl mx-auto"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3">
            Clear Scope &amp; Deliverables
          </span>
          <h2
            className="text-5xl md:text-7xl font-bold mb-4 tracking-tight text-[#121212]"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Services
          </h2>
          <p className="text-lg sm:text-xl text-[#475569] leading-relaxed">
            Focused builds with clear timelines, whether you need a site that converts or an
            automation that removes manual work.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-10">
          {/* Pillar 1: Web Development */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#F5F5F7] rounded-[2.5rem] p-8 sm:p-10 md:p-12 border border-gray-200/80 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3.5 bg-white rounded-2xl shadow-sm text-[#121212]">
                    <Globe size={26} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#475569] bg-white/80 px-3 py-1 rounded-full border border-gray-200">
                    Web &amp; Software
                  </span>
                </div>
                <span className="text-xs font-semibold text-[#121212] bg-white px-3 py-1 rounded-full border border-gray-200">
                  Typical Delivery: 7-14 Days
                </span>
              </div>

              <h3
                className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-[#121212]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Websites &amp; Custom Apps
              </h3>

              <p className="text-[#475569] text-base md:text-lg mb-8 leading-relaxed">
                Built for speed, mobile clarity, and lead conversion. Engineered with React,
                TypeScript, and clean SEO foundations.
              </p>

              <div className="space-y-5 mb-10">
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-black flex-shrink-0" />
                    <h4
                      className="text-xl font-bold text-[#121212]"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      Conversion-Focused Business Websites
                    </h4>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Fast, responsive sites for service businesses, consultants, and brands, complete
                    with lead capture, Open Graph tags, and custom domain deployment.
                  </p>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-black flex-shrink-0" />
                    <h4
                      className="text-xl font-bold text-[#121212]"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      Internal Tools, Portals &amp; Interactive Apps
                    </h4>
                  </div>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    Custom quote calculators, client dashboards, interactive web modules, and
                    tailored web applications built around your exact operations.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onContactClick('Business Website')}
              className="w-full py-4 px-8 bg-[#121212] text-white rounded-full font-medium flex items-center justify-center gap-2 group-hover:bg-black transition-all shadow-md"
            >
              <span>Discuss a Web Project</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>

          {/* Pillar 2: AI & Automation */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-[#121212] text-white rounded-[2.5rem] p-8 sm:p-10 md:p-12 border border-[#121212] shadow-2xl flex flex-col justify-between group hover:shadow-2xl transition-all"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-3.5 bg-white/10 backdrop-blur-md rounded-2xl text-white">
                    <Bot size={26} />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-300 bg-white/10 px-3 py-1 rounded-full border border-white/10">
                    AI &amp; Automation
                  </span>
                </div>
                <span className="text-xs font-semibold text-white bg-white/10 px-3 py-1 rounded-full border border-white/15">
                  Typical Delivery: 1-3 Weeks
                </span>
              </div>

              <h3
                className="text-3xl md:text-4xl font-bold mb-4 tracking-tight text-white"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Workflow &amp; AI Automation
              </h3>

              <p className="text-gray-300 text-base md:text-lg mb-8 leading-relaxed">
                Eliminate slow manual quoting and missed inquiries with automated systems that work
                round the clock.
              </p>

              <div className="space-y-5 mb-10">
                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-white flex-shrink-0" />
                    <h4
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      Automated Quote &amp; Inquiry Systems
                    </h4>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Capture WhatsApp or web leads, calculate custom pricing automatically, generate
                    clean estimates/PDFs, and sync straight to your inbox or CRM.
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-md rounded-2xl p-6 border border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={18} className="text-white flex-shrink-0" />
                    <h4
                      className="text-xl font-bold text-white"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      AI Assistants &amp; API Integrations
                    </h4>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">
                    Custom AI assistants, lead qualification chat widgets, internal knowledge tools,
                    and reliable API workflows built around how your team works.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={() => onContactClick('Quote / Workflow Automation')}
              className="w-full py-4 px-8 bg-white text-[#121212] rounded-full font-medium flex items-center justify-center gap-2 group-hover:bg-gray-100 transition-all shadow-md"
            >
              <span>Discuss an Automation Project</span>
              <ArrowRight size={18} />
            </button>
          </motion.div>
        </div>

        {/* Agency Overflow Partnership Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-[#F5F5F7] border border-gray-200/80 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-white rounded-2xl border border-gray-200 text-[#121212] shadow-sm flex-shrink-0">
              <Briefcase size={22} />
            </div>
            <div>
              <h4
                className="text-xl font-bold text-[#121212] mb-1"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Running a Marketing or Design Agency?
              </h4>
              <p className="text-sm sm:text-base text-[#475569]">
                I partner with boutique agencies on contract or white-label overflow, handling
                custom React/Next.js builds, interactive pages, and AI/API automations reliably.
              </p>
            </div>
          </div>
          <button
            onClick={() => onContactClick('Agency Overflow / Contract')}
            className="w-full md:w-auto px-6 py-3.5 bg-[#121212] text-white rounded-full text-sm font-medium hover:bg-black transition-all whitespace-nowrap inline-flex items-center justify-center gap-2"
          >
            <span>Partner on Overflow</span>
            <ArrowRight size={16} />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
