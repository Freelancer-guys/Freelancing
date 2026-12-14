import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Mail, Linkedin, Copy, Check } from 'lucide-react';
import { useState, useEffect, FormEvent } from 'react';
import emailjs from '@emailjs/browser';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultProjectType?: string;
}

const projectTypes = [
  'Business Website',
  'Quote / Workflow Automation',
  'AI Assistant / Agent',
  'Agency Overflow / Contract',
];

export default function ContactModal({
  isOpen,
  onClose,
  defaultProjectType = 'Business Website',
}: ContactModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: defaultProjectType,
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (defaultProjectType) {
      setFormData((prev) => ({ ...prev, projectType: defaultProjectType }));
    }
  }, [defaultProjectType, isOpen]);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('swagathreddykasula@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    const formattedMessage = [
      `Project Type: ${formData.projectType}`,
      '',
      formData.message,
    ].join('\n');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError('Email service is not configured yet. Please use Copy Email or Open Mail above.');
      setIsSubmitting(false);
      return;
    }

    try {
      const result = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: formData.name,
          from_email: formData.email,
          message: formattedMessage,
          to_name: 'Swagath',
        },
        publicKey
      );

      if (result.status === 200) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          projectType: defaultProjectType,
          message: '',
        });
        setTimeout(() => {
          setIsSuccess(false);
          onClose();
        }, 3000);
        setIsSubmitting(false);
        return;
      }

      setError('Could not send your message automatically. Please use Copy Email or Open Mail above.');
    } catch (err) {
      console.warn('EmailJS error:', err);
      setError('Could not send right now. Please click Copy Email or Open Mail above to reach me directly.');
    }

    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center p-0 md:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="relative w-full md:max-w-xl z-10 bg-white rounded-t-[2rem] md:rounded-3xl shadow-2xl max-h-[92vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-gray-200 rounded-t-[2rem] md:rounded-t-3xl z-10">
              <div className="flex items-center justify-between">
                <div>
                  <h3
                    className="text-2xl font-bold tracking-tight text-[#121212]"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    Start a Project
                  </h3>
                  <p className="text-[#475569] text-xs sm:text-sm mt-0.5">
                    Typical reply within 12 hours · Direct with Swagath
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close contact dialog"
                  className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6">
              {/* Quick Reach Out */}
              <div className="mb-6">
                <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-2.5">
                  Direct Channels
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#F5F5F7] hover:bg-gray-200 text-[#121212] rounded-full text-xs font-semibold transition-all border border-gray-200"
                  >
                    {copied ? (
                      <Check size={13} className="text-emerald-600" />
                    ) : (
                      <Copy size={13} />
                    )}
                    <span>{copied ? 'Copied Email!' : 'Copy Email'}</span>
                  </button>
                  <a
                    href="mailto:swagathreddykasula@gmail.com"
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#F5F5F7] hover:bg-gray-200 text-[#121212] rounded-full text-xs font-semibold transition-all border border-gray-200"
                  >
                    <Mail size={13} />
                    <span>Open Mail</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/swagathreddykasula"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3.5 py-2 bg-[#0A66C2]/10 hover:bg-[#0A66C2]/20 text-[#0A66C2] rounded-full text-xs font-semibold transition-all border border-[#0A66C2]/20"
                  >
                    <Linkedin size={13} />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>

              {isSuccess ? (
                <motion.div
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle2 className="w-16 h-16 text-emerald-500 mb-4" />
                  <h4
                    className="text-2xl font-bold mb-2 text-[#121212]"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    Inquiry Received!
                  </h4>
                  <p className="text-sm text-[#475569] max-w-sm">
                    Thanks for reaching out. I’ll review your details and reply within 12 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5 border-t border-gray-100 pt-5">
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-xl flex items-center gap-2 text-sm">
                      <AlertCircle size={18} />
                      {error}
                    </div>
                  )}

                  {/* Project Type Selector */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2">
                      What are you looking to build?
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {projectTypes.map((type) => {
                        const active = formData.projectType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData((prev) => ({ ...prev, projectType: type }))}
                            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all border ${
                              active
                                ? 'bg-[#121212] text-white border-[#121212]'
                                : 'bg-[#F5F5F7] text-[#475569] border-gray-200 hover:border-gray-300'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-xs font-semibold mb-1.5">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F5F7] border border-gray-200 focus:border-[#121212] focus:outline-none transition-all text-sm"
                        placeholder="Alex Morgan"
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-xs font-semibold mb-1.5">
                        Work Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-2.5 rounded-2xl bg-[#F5F5F7] border border-gray-200 focus:border-[#121212] focus:outline-none transition-all text-sm"
                        placeholder="alex@company.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-xs font-semibold mb-1.5">
                      Project Goal or Bottleneck
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={3}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F5F5F7] border border-gray-200 focus:border-[#121212] focus:outline-none transition-all resize-none text-sm"
                      placeholder="Share your website URL, what you'd like to automate, or your timeline..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full px-8 py-3.5 bg-[#121212] text-white rounded-full font-medium hover:bg-black hover:shadow-xl disabled:opacity-50 transition-all text-sm"
                  >
                    {isSubmitting ? 'Sending Inquiry...' : 'Send Inquiry'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
