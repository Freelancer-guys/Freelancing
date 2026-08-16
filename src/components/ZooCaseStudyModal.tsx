import { motion, AnimatePresence } from 'framer-motion';
import { X, Gamepad2, Layers, Compass, CheckCircle } from 'lucide-react';
import ImageCarousel from './ImageCarousel';

interface ZooCaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const experiencesList = [
  'Ocean Puzzle & Marine Currents',
  'Climate Change & Sea Level Simulator',
  'Animal Sounds & Species Finder',
  'Ayala\'s Dayout Story Game',
  'Go Tectonic Plates Explorer',
  'Dichotomous Identification Key',
  'Biomap & Species Distribution',
  'Cladogram & Evolutionary Tree',
  'Anatomy & Organ Functions',
  'KWL Interactive Learning Board',
  'Which Rockstar? Geology Game',
  'Sea Salt & Chemistry Explorer',
  'Sea Sketching & Drawing Tool',
  'Spin the Wheel Quiz',
  'Family Tree & Biodiversity',
  'Interactive Data Graphing Tool'
];

export default function ZooCaseStudyModal({ isOpen, onClose }: ZooCaseStudyModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-3 bg-black/5 hover:bg-black/10 rounded-full text-[#121212] transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          {/* Scrollable Modal Content */}
          <div className="overflow-y-auto p-6 sm:p-10 md:p-12 space-y-10">
            {/* Header section */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3.5 py-1 bg-[#F5F5F7] border border-gray-200 rounded-full text-xs font-bold text-gray-700 tracking-wide uppercase">
                  Zoo Outreach Organisation · India 🇮🇳
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#121212] mb-3" style={{ fontFamily: 'Georgia, serif' }}>
                Interactive Ocean Learning Platform
              </h2>
              <p className="text-lg md:text-xl text-gray-600 font-light">
                Interactive educational experiences for marine conservation
              </p>
            </div>

            {/* Hero Image Preview */}
            <div className="h-64 sm:h-80 md:h-[450px] rounded-3xl overflow-hidden shadow-inner relative border border-gray-100 bg-[#06121E]">
              <img 
                src="/zoo1.png" 
                alt="Interactive Ocean Learning Platform Preview" 
                className="w-full h-full object-cover object-top"
              />
            </div>

            {/* Key Stats Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-6 bg-[#F5F5F7] rounded-3xl border border-gray-100">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-black">
                  <Gamepad2 size={22} />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#121212]">16+ Interactive</div>
                  <div className="text-xs text-gray-500 font-medium">Educational Experiences</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-black">
                  <Compass size={22} />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#121212]">Educational &</div>
                  <div className="text-xs text-gray-500 font-medium">Conservation Focused</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-3 bg-white rounded-2xl shadow-sm text-black">
                  <Layers size={22} />
                </div>
                <div>
                  <div className="text-lg font-bold text-[#121212]">Web-Based</div>
                  <div className="text-xs text-gray-500 font-medium">Interactive Games</div>
                </div>
              </div>
            </div>

            {/* About the Project */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#121212]" style={{ fontFamily: 'Georgia, serif' }}>
                About the Project
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Developed a collection of interactive educational games and learning experiences focused on marine ecosystems, biodiversity, climate, geology, anatomy, and conservation. The experiences were designed to make complex environmental topics more engaging and accessible for students.
              </p>
            </div>

            {/* What I Worked On */}
            <div className="space-y-4">
              <h3 className="text-2xl font-bold text-[#121212]" style={{ fontFamily: 'Georgia, serif' }}>
                What I Worked On
              </h3>
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                Frontend development and interactive experience implementation across a collection of browser-based educational games.
              </p>
            </div>

            {/* List of Developed Experiences */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xl font-bold text-[#121212]" style={{ fontFamily: 'Georgia, serif' }}>
                Included Experiences & Interactive Modules
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {experiencesList.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 p-3 rounded-2xl bg-gray-50 border border-gray-100 text-sm font-medium text-gray-800">
                    <CheckCircle size={16} className="text-black flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer Action */}
            <div className="pt-6 border-t border-gray-100 flex justify-end">
              <button
                onClick={onClose}
                className="px-8 py-3.5 bg-[#121212] text-white rounded-full font-medium hover:bg-black/90 transition-all"
              >
                Close Case Study
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
