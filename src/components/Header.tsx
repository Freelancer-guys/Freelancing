import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onContactClick: (projectType?: string) => void;
  onAboutMeClick: () => void;
}

const navItems = [
  { id: 'client-work', label: 'Client Work' },
  { id: 'why-me', label: 'Process' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
];

export default function Header({ onContactClick, onAboutMeClick }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (id: string) => {
    setIsOpen(false);
    if (id === 'about') {
      onAboutMeClick();
      return;
    }
    if (id === 'contact') {
      onContactClick();
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 pt-4">
        <div
          className={`max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-2.5 rounded-full transition-all duration-300 ${
            scrolled
              ? 'bg-white/85 backdrop-blur-xl border border-gray-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.06)]'
              : 'bg-white/60 backdrop-blur-md border border-white/60'
          }`}
        >
          {/* Brand */}
          <button
            onClick={() => handleNav('hero')}
            className="flex items-center gap-3 text-left group"
          >
            <span className="w-8 h-8 rounded-full bg-[#121212] text-white flex items-center justify-center text-xs font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              SR
            </span>
            <span className="font-semibold text-sm sm:text-base tracking-tight text-[#121212]">
              Swagath Reddy
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#121212] rounded-full hover:bg-gray-100/80 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onContactClick()}
              className="hidden md:inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#121212] hover:bg-black text-white text-xs sm:text-sm font-medium rounded-full transition-all hover:shadow-md"
            >
              <span>Start a Project</span>
              <ArrowUpRight size={15} />
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[#F5F5F7] hover:bg-gray-200 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
            />
            <motion.nav
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.2 }}
              className="fixed top-20 right-4 left-4 bg-white rounded-3xl shadow-2xl p-3 z-50 border border-gray-100 md:hidden"
            >
              {navItems.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleNav(s.id)}
                  className="w-full px-5 py-3.5 text-left text-base font-medium text-[#121212] hover:bg-[#F5F5F7] rounded-2xl transition-colors"
                  style={{ fontFamily: 'Georgia, serif' }}
                >
                  {s.label}
                </button>
              ))}
              <div className="pt-2 mt-2 border-t border-gray-100">
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onContactClick();
                  }}
                  className="w-full py-3.5 px-5 bg-[#121212] text-white rounded-2xl font-medium flex items-center justify-center gap-2"
                >
                  <span>Start a Project</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </motion.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
