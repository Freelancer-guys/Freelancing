import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Mail, Linkedin, Instagram, MessageSquare } from 'lucide-react';
import { useState, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ isOpen, onClose }: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        const result = await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_name: 'Swagath',
          },
          publicKey
        );

        if (result.status === 200) {
          setIsSuccess(true);
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => {
            setIsSuccess(false);
            onClose();
          }, 3000);
          setIsSubmitting(false);
          return;
        }
      } catch (err) {
        console.warn('EmailJS error, using mailto fallback:', err);
      }
    }

    // Mailto fallback
    const mailtoSubject = encodeURIComponent(`Project Inquiry from ${formData.name}`);
    const mailtoBody = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:swagathreddykasula@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;

    setIsSuccess(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 3000);
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />

          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-white rounded-t-[2rem] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 rounded-t-[2rem]">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-2xl font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
                    Get in Touch
                  </h3>
                  <p className="text-[#475569] text-sm mt-1">
                    Let's discuss your project
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Direct Quick Contact Buttons */}
              <div className="mb-8">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                  Quick Reach Out
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="mailto:swagathreddykasula@gmail.com"
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#F5F5F7] hover:bg-gray-200 text-[#121212] rounded-full text-xs font-semibold transition-all border border-gray-200"
                  >
                    <Mail size={14} />
                    <span>Email Me</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/swagathreddykasula"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 text-[#0A66C2] rounded-full text-xs font-semibold transition-all border border-[#0A66C2]/20"
                  >
                    <Linkedin size={14} />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://www.instagram.com/_swagathreddy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-orange-500/10 hover:from-purple-500/20 hover:via-pink-500/20 hover:to-orange-500/20 text-pink-600 rounded-full text-xs font-semibold transition-all border border-pink-200"
                  >
                    <Instagram size={14} />
                    <span>Instagram DM</span>
                  </a>
                </div>
              </div>

              {isSuccess ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12"
                >
                  <CheckCircle2 className="w-20 h-20 text-green-500 mb-4" />
                  <h4 className="text-2xl font-bold mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                    Message Sent!
                  </h4>
                  <p className="text-[#475569]">I'll get back to you soon.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-sm">
                      <AlertCircle size={18} />
                      {error}
                    </div>
                  )}
                  
                  <div className="relative border-t border-gray-100 pt-6">
                    <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-gray-200 focus:border-[#121212] focus:outline-none transition-all"
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-gray-200 focus:border-[#121212] focus:outline-none transition-all"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-gray-200 focus:border-[#121212] focus:outline-none transition-all resize-none"
                      placeholder="Tell me about your project..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-4 bg-[#121212] text-white rounded-full font-medium hover:shadow-xl disabled:opacity-50 transition-all"
                  >
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}