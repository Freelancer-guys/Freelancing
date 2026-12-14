import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Globe,
  Server,
  Sparkles,
  Calculator,
  ChevronLeft,
  ChevronRight,
  MousePointer2,
  MapPin,
  ExternalLink,
  ArrowRight,
  BookOpen,
} from 'lucide-react';
import ImageCarousel from './ImageCarousel';
import ZooCaseStudyModal from './ZooCaseStudyModal';
import TimberDemoModal from './TimberDemoModal';

interface ClientWorkProps {
  onContactClick: (projectType?: string) => void;
}

interface ProjectItem {
  id: number;
  icon: typeof Sparkles;
  badge: string;
  title: string;
  location: string;
  modalType?: 'zoo' | 'timber';
  link?: string;
  description: string;
  outcome: string;
  features: string[];
  images: string[];
}

const projects: ProjectItem[] = [
  {
    id: 1,
    icon: Sparkles,
    badge: 'Contract Delivery',
    title: 'Interactive Ocean Learning Platform',
    location: 'Zoo Outreach Organisation · India',
    modalType: 'zoo',
    description:
      'Built 16+ browser-based educational games and simulations helping students explore marine life, climate change, and conservation.',
    outcome: 'Shipped 16 interactive modules with zero-install browser access.',
    features: ['16+ Web Modules', 'Interactive Games', 'Frontend Engineering'],
    images: ['/zoo1.png'],
  },
  {
    id: 2,
    icon: Calculator,
    badge: 'Custom Software • Live Demo',
    title: 'Timber Business Automation',
    location: 'Hyderabad, India',
    modalType: 'timber',
    description:
      'Custom CFT pricing and GST invoicing engine replacing manual timber yard calculation sheets with instant customer quotes.',
    outcome: 'Cut quote preparation from 15 minutes to under 30 seconds.',
    features: ['Live CFT Sandbox', 'GST Invoicing', 'Business Logic'],
    images: ['/timber1.png', '/timber.png'],
  },
  {
    id: 3,
    icon: Server,
    badge: 'Client Website',
    title: 'Damodaran IT Consultants',
    location: 'Melbourne, Australia',
    link: 'https://damodaran.vercel.app/',
    description:
      'Clean corporate website for an IT consulting firm specializing in software engineering, data analytics, and cybersecurity.',
    outcome: 'Structured service positioning with direct inquiry & payment flows.',
    features: ['Corporate Site', 'Responsive UI', 'Lead Capture'],
    images: ['/damodaran1.png', '/damodaran2.png'],
  },
  {
    id: 4,
    icon: Globe,
    badge: 'Client Website',
    title: 'Infosoft Technologies',
    location: 'Melbourne, Australia',
    link: 'https://infosoftechnologies.vercel.app/',
    description:
      'B2B service showcase for a technology consulting practice offering cloud architecture and managed data solutions.',
    outcome: 'Clear enterprise service architecture and fast mobile navigation.',
    features: ['B2B Web Build', 'Service Showcase', 'Contact Sync'],
    images: ['/infosofttech1.png', '/infosofttech2.png'],
  },
  {
    id: 5,
    icon: Sparkles,
    badge: 'Industry Showcase',
    title: 'Lumiera - Interior Studio',
    location: 'Pan-India',
    link: 'https://lumiera.vercel.app/',
    description:
      'Interactive editorial portfolio concept for an interior architecture studio featuring smooth motion and an AI chat widget.',
    outcome: 'Demonstrates high-trust visual storytelling + automated inquiry chat.',
    features: ['AI Chat Widget', 'Motion UI', 'SEO Ready'],
    images: ['/interior1.png', '/interior2.png'],
  },
  {
    id: 6,
    icon: Sparkles,
    badge: 'Industry Showcase',
    title: 'Vivaah Luxe - Wedding Gallery',
    location: 'Udaipur, India',
    link: 'https://vivaah.vercel.app/',
    description:
      'Visual-first editorial web showcase designed for luxury event planners with a fast masonry gallery and inquiry flow.',
    outcome: 'Built for high-resolution storytelling without sacrificing speed.',
    features: ['Editorial UI', 'Masonry Gallery', 'Mobile First'],
    images: ['/Wedding1.png', '/wedding2.png'],
  },
];

export default function ClientWork({ onContactClick }: ClientWorkProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(scrollRef, { once: true, margin: '-100px' });
  const [activeCard, setActiveCard] = useState(0);
  const [isZooModalOpen, setIsZooModalOpen] = useState(false);
  const [isTimberModalOpen, setIsTimberModalOpen] = useState(false);

  const getCardStride = () => {
    if (!scrollRef.current) return 400;
    const firstCard = scrollRef.current.firstElementChild as HTMLElement | null;
    return firstCard ? firstCard.offsetWidth + 24 : scrollRef.current.offsetWidth * 0.85;
  };

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const stride = getCardStride();
    const index = Math.round(scrollRef.current.scrollLeft / stride);
    setActiveCard(Math.max(0, Math.min(index, projects.length - 1)));
  };

  const scrollToIndex = (index: number) => {
    if (!scrollRef.current) return;
    const clamped = Math.max(0, Math.min(index, projects.length - 1));
    const stride = getCardStride();
    scrollRef.current.scrollTo({
      left: clamped * stride,
      behavior: 'smooth',
    });
  };

  const openProjectModal = (type: 'zoo' | 'timber') => {
    if (type === 'zoo') setIsZooModalOpen(true);
    if (type === 'timber') setIsTimberModalOpen(true);
  };

  return (
    <section
      id="client-work"
      className="py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
        className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div className="max-w-2xl">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3">
            Selected Work &amp; Live Demos
          </span>
          <h2
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 tracking-tight text-[#121212]"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            Client Work
          </h2>
          <p className="text-base sm:text-lg text-[#475569] mb-4 md:mb-0">
            Contract deliveries, interactive internal tools, and live web builds. Click any card
            to inspect case studies, test the live calculator, or preview builds.
          </p>

          <div className="flex md:hidden items-center gap-4 mt-4">
            <div className="flex gap-2">
              {projects.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 transition-all duration-300 rounded-full ${
                    activeCard === i ? 'w-8 bg-black' : 'w-2 bg-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs font-medium text-gray-500">
              <MousePointer2 size={12} className="animate-pulse" />
              <span>Swipe projects</span>
            </div>
          </div>
        </div>

        <div className="hidden md:flex gap-3">
          <button
            onClick={() => scrollToIndex(activeCard - 1)}
            aria-label="Previous project"
            className="p-4 border border-gray-200 bg-white rounded-full hover:bg-[#121212] hover:text-white transition-all shadow-sm"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            onClick={() => scrollToIndex(activeCard + 1)}
            aria-label="Next project"
            className="p-4 border border-gray-200 bg-white rounded-full hover:bg-[#121212] hover:text-white transition-all shadow-sm"
          >
            <ChevronRight size={22} />
          </button>
        </div>
      </motion.div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-8 outline-none"
      >
        {projects.map((project, index) => (
          <div
            key={project.id}
            className="min-w-[90%] md:min-w-[48%] lg:min-w-[42%] snap-center"
          >
            <ProjectCard
              project={project}
              index={index}
              isInView={isInView}
              onOpenModal={openProjectModal}
            />
          </div>
        ))}

        <div className="min-w-[4%] md:hidden" />
      </div>

      <ZooCaseStudyModal
        isOpen={isZooModalOpen}
        onClose={() => setIsZooModalOpen(false)}
        onContactClick={onContactClick}
      />
      <TimberDemoModal
        isOpen={isTimberModalOpen}
        onClose={() => setIsTimberModalOpen(false)}
        onContactClick={onContactClick}
      />
    </section>
  );
}

function ProjectCard({
  project,
  index,
  isInView,
  onOpenModal,
}: {
  project: ProjectItem;
  index: number;
  isInView: boolean;
  onOpenModal: (type: 'zoo' | 'timber') => void;
}) {
  const handleCardAction = () => {
    if (project.modalType) {
      onOpenModal(project.modalType);
    } else if (project.link) {
      window.open(project.link, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      onClick={handleCardAction}
      className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-md border border-gray-100 h-full flex flex-col group hover:shadow-xl transition-all select-none cursor-pointer"
    >
      <div className="mb-7 -mx-6 md:-mx-8 -mt-6 md:-mt-8 h-56 md:h-64 overflow-hidden rounded-t-[2.5rem] relative">
        <ImageCarousel images={project.images} alt={project.title} />

        {/* Subtle badge overlay */}
        <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide">
          {project.badge}
        </div>
      </div>

      <div className="flex-grow">
        <div className="flex justify-between items-start gap-3 mb-5">
          <div className="w-11 h-11 bg-[#121212] rounded-2xl flex items-center justify-center text-white flex-shrink-0">
            <project.icon size={20} />
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-gray-50 border border-gray-200/70 rounded-full text-[10px] font-bold text-gray-600 uppercase tracking-wider text-right">
            <MapPin size={10} className="text-gray-400 flex-shrink-0" />
            <span>{project.location}</span>
          </div>
        </div>

        <h3
          className="text-2xl md:text-3xl font-bold mb-2.5 tracking-tight leading-tight text-[#121212]"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          {project.title}
        </h3>
        <p className="text-sm md:text-base text-[#475569] mb-4 leading-relaxed">
          {project.description}
        </p>

        <div className="px-4 py-2.5 rounded-2xl bg-[#F5F5F7] border border-gray-200/60 text-xs sm:text-sm font-medium text-[#121212] mb-5">
          <span className="font-bold">Impact:</span> {project.outcome}
        </div>
      </div>

      <div className="flex flex-col gap-4 mt-auto">
        <div className="flex flex-wrap gap-2">
          {project.features.map((feature, idx) => (
            <span
              key={idx}
              className="px-3 py-1 bg-[#F5F5F7] text-[#121212] rounded-full text-[11px] font-semibold"
            >
              {feature}
            </span>
          ))}
        </div>

        <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
          {project.modalType === 'zoo' ? (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#121212] group-hover:translate-x-1 transition-transform">
              <BookOpen size={15} />
              <span>Read Case Study &amp; 16 Modules</span>
              <ArrowRight size={15} />
            </span>
          ) : project.modalType === 'timber' ? (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#121212] group-hover:translate-x-1 transition-transform">
              <Calculator size={15} />
              <span>Try Live Quote Engine</span>
              <ArrowRight size={15} />
            </span>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#121212] group-hover:translate-x-1 transition-transform">
              <span>Open Live Preview</span>
              <ExternalLink size={15} />
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
