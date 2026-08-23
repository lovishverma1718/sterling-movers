import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, HelpCircle, Phone } from 'lucide-react';
import { SectionLabel } from '@/components/common/SectionLabel';
import { COMPANY_INFO } from '@/constants/assets';

const faqs = [
  {
    question: 'What should I prepare before moving day?',
    answer: 'Ensure boxes are taped securely, labeled by room, and that walkways are clear. Setting aside personal essentials and valuables in a separate bag or box helps keep your day stress-free.',
  },
  {
    question: 'How far in advance should I contact a moving company?',
    answer: 'It is generally recommended to get in touch as soon as your moving date is known. Early planning allows better coordination for scheduling and loading logistics.',
  },
  {
    question: 'Can Sterling Movers help with loading and unloading?',
    answer: 'Yes. Sterling Movers provides dedicated loading and unloading support, assisting with heavy furniture, boxes, and truck packing for your relocation.',
  },
  {
    question: 'Can I ask about packing support?',
    answer: 'Absolutely. Contact our team to discuss your packing and boxing requirements, and we can advise on practical steps and support for your moving timeline.',
  },
  {
    question: 'How do I request a quote?',
    answer: 'You can submit the quote form on this page with your move details, or call us directly at 825-556-5488 to discuss your needs with a representative.',
  },
  {
    question: 'How can I contact Sterling Movers?',
    answer: `You can reach Sterling Movers Inc. directly by telephone at ${COMPANY_INFO.phone}, or via the inquiry form on our website. We are based in Edmonton, Canada.`,
  },
];

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 lg:py-28 bg-white relative overflow-hidden">
      <div className="max-w-[1000px] mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
          <SectionLabel className="mb-4 mx-auto">
            Questions & Answers
          </SectionLabel>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-4">
            Frequently asked questions.
          </h2>
          <p className="text-base text-sterling-text-muted leading-relaxed">
            Helpful answers to common moving questions. If you have specific logistics or unusual items, feel free to give us a call.
          </p>
        </div>

        {/* Accordion list */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen ? 'border-[#1769C2]/40 bg-[#F7F9FC] shadow-sm' : 'border-[#0A1B31]/10 bg-white hover:border-[#0A1B31]/20'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2385E8]"
                  aria-expanded={isOpen}
                >
                  <span className="text-base sm:text-lg font-bold text-[#071426]">
                    {faq.question}
                  </span>
                  <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#1769C2] text-white' : 'bg-slate-100 text-[#0A1B31]'
                  }`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-sterling-text-muted leading-relaxed border-t border-slate-200/60 mt-1">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom prompt */}
        <div className="mt-12 text-center p-6 rounded-2xl bg-[#F7F9FC] border border-[#0A1B31]/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-10 h-10 rounded-xl bg-[#1769C2]/10 text-[#1769C2] flex items-center justify-center shrink-0">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#071426]">Have a question not listed here?</div>
              <div className="text-xs text-sterling-text-muted">Our Edmonton dispatch team is glad to answer your questions.</div>
            </div>
          </div>

          <a
            href={COMPANY_INFO.phoneTel}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white hover:bg-slate-50 text-[#0A1B31] border border-[#CBD3DC] text-sm font-bold shadow-sm transition-all"
          >
            <Phone className="w-3.5 h-3.5 text-[#1769C2] fill-current" />
            <span>Call {COMPANY_INFO.phone}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
