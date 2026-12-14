import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { X, Calculator, Copy, Check, ArrowRight, Layers, Clock, FileText } from 'lucide-react';

interface TimberDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContactClick: (projectType?: string) => void;
}

const woodGrades = [
  { name: 'Burma Teak (Premium)', ratePerCft: 4200 },
  { name: 'Ghana Teak (Standard)', ratePerCft: 2450 },
  { name: 'Sal Wood (Structural)', ratePerCft: 1850 },
  { name: 'Pine Wood (Framing)', ratePerCft: 980 },
];

export default function TimberDemoModal({ isOpen, onClose, onContactClick }: TimberDemoModalProps) {
  const [selectedWood, setSelectedWood] = useState(woodGrades[1].name);
  const [lengthFt, setLengthFt] = useState(8);
  const [widthIn, setWidthIn] = useState(4);
  const [thicknessIn, setThicknessIn] = useState(2);
  const [quantity, setQuantity] = useState(12);
  const [includeGst, setIncludeGst] = useState(true);
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const gradeObj = woodGrades.find((g) => g.name === selectedWood) || woodGrades[0];
  const singleCft = (Math.max(0, lengthFt) * Math.max(0, widthIn) * Math.max(0, thicknessIn)) / 144;
  const totalCft = singleCft * Math.max(1, quantity);
  const subtotal = Math.round(totalCft * gradeObj.ratePerCft);
  const gstAmount = includeGst ? Math.round(subtotal * 0.18) : 0;
  const grandTotal = subtotal + gstAmount;

  const handleCopyQuote = () => {
    const summary = [
      `TIMBER ESTIMATE SUMMARY`,
      `Grade: ${gradeObj.name} (₹${gradeObj.ratePerCft.toLocaleString('en-IN')}/CFT)`,
      `Size: ${lengthFt}ft × ${widthIn}" × ${thicknessIn}" × ${quantity} pcs`,
      `Total Volume: ${totalCft.toFixed(2)} CFT`,
      `Subtotal: ₹${subtotal.toLocaleString('en-IN')}`,
      includeGst ? `GST (18%): ₹${gstAmount.toLocaleString('en-IN')}` : `GST: Excluded`,
      `Grand Total: ₹${grandTotal.toLocaleString('en-IN')}`,
    ].join('\n');
    navigator.clipboard?.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          <button
            onClick={onClose}
            className="absolute top-6 right-6 z-20 p-3 bg-black/5 hover:bg-black/10 rounded-full text-[#121212] transition-colors"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <div className="overflow-y-auto p-6 sm:p-10 md:p-12 space-y-8">
            {/* Header */}
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="px-3.5 py-1 bg-[#F5F5F7] border border-gray-200 rounded-full text-xs font-bold text-gray-700 tracking-wide uppercase">
                  Custom Business Software · Hyderabad, India
                </span>
                <span className="px-3 py-1 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-bold text-emerald-700">
                  Interactive Live Sandbox
                </span>
              </div>
              <h2
                className="text-3xl sm:text-4xl font-bold tracking-tight text-[#121212] mb-2"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Timber Pricing &amp; Invoice Engine
              </h2>
              <p className="text-base sm:text-lg text-[#475569]">
                Replaced manual cubic-feet (CFT) calculator spreadsheets with an instant quoting and
                GST billing workflow. Try the live formula below:
              </p>
            </div>

            {/* Key Impact Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-5 bg-[#F5F5F7] rounded-3xl border border-gray-200/70">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white rounded-2xl shadow-sm text-[#121212]">
                  <Clock size={20} />
                </div>
                <div>
                  <div className="text-base font-bold text-[#121212]">&lt; 30 Seconds</div>
                  <div className="text-xs text-[#64748B]">Down from 15 min/quote</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white rounded-2xl shadow-sm text-[#121212]">
                  <Layers size={20} />
                </div>
                <div>
                  <div className="text-base font-bold text-[#121212]">Zero Math Errors</div>
                  <div className="text-xs text-[#64748B]">Automated CFT &amp; GST logic</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-white rounded-2xl shadow-sm text-[#121212]">
                  <FileText size={20} />
                </div>
                <div>
                  <div className="text-base font-bold text-[#121212]">1-Click Share</div>
                  <div className="text-xs text-[#64748B]">WhatsApp-ready quote summary</div>
                </div>
              </div>
            </div>

            {/* Live Interactive Sandbox */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 bg-[#F5F5F7] p-5 sm:p-7 rounded-3xl border border-gray-200/80">
              <div className="lg:col-span-3 space-y-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#64748B]">
                  <Calculator size={14} />
                  <span>Configure Timber Batch</span>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#121212] mb-1.5">
                    Timber Species / Grade
                  </label>
                  <select
                    value={selectedWood}
                    onChange={(e) => setSelectedWood(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-gray-200 text-sm font-medium text-[#121212] focus:outline-none focus:border-[#121212]"
                  >
                    {woodGrades.map((g) => (
                      <option key={g.name} value={g.name}>
                        {g.name} (₹{g.ratePerCft.toLocaleString('en-IN')}/CFT)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Length (ft)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={lengthFt}
                      onChange={(e) => setLengthFt(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-[#121212]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Width (in)
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={36}
                      value={widthIn}
                      onChange={(e) => setWidthIn(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-[#121212]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Thick (in)
                    </label>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      max={24}
                      value={thicknessIn}
                      onChange={(e) => setThicknessIn(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-[#121212]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#475569] mb-1">
                      Pieces
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={500}
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-sm font-semibold text-[#121212]"
                    />
                  </div>
                </div>

                <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[#121212] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={includeGst}
                    onChange={(e) => setIncludeGst(e.target.checked)}
                    className="w-4 h-4 rounded accent-[#121212]"
                  />
                  <span>Include 18% GST in Invoice Calculation</span>
                </label>
              </div>

              {/* Live Calculated Output Card */}
              <div className="lg:col-span-2 bg-[#121212] text-white rounded-2xl p-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-gray-400 uppercase tracking-widest font-semibold">
                    <span>Instant Output</span>
                    <span>CFT Engine</span>
                  </div>

                  <div className="pt-1 border-t border-white/10 space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Volume / Piece</span>
                      <span className="font-mono font-semibold">{singleCft.toFixed(2)} CFT</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Total Volume</span>
                      <span className="font-mono font-semibold">{totalCft.toFixed(2)} CFT</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Subtotal</span>
                      <span className="font-mono">₹{subtotal.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">GST (18%)</span>
                      <span className="font-mono">₹{gstAmount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/15">
                  <div className="text-xs text-gray-400 mb-0.5">Final Invoice Total</div>
                  <div
                    className="text-3xl font-bold tracking-tight mb-4"
                    style={{ fontFamily: 'Georgia, serif' }}
                  >
                    ₹{grandTotal.toLocaleString('en-IN')}
                  </div>

                  <button
                    onClick={handleCopyQuote}
                    className="w-full py-2.5 px-4 rounded-xl bg-white text-[#121212] hover:bg-gray-100 text-xs font-bold flex items-center justify-center gap-2 transition-colors"
                  >
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copied ? 'Copied Quote Summary!' : 'Copy WhatsApp Quote'}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-sm text-[#475569]">
                Need an automated quoting or billing tool tailored to your business?
              </p>
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-[#F5F5F7] text-[#121212] rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onClose();
                    onContactClick('Quote / Workflow Automation');
                  }}
                  className="flex-1 sm:flex-initial px-6 py-3 bg-[#121212] text-white rounded-full text-sm font-medium hover:bg-black transition-all inline-flex items-center justify-center gap-2"
                >
                  <span>Build Similar Tool</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
