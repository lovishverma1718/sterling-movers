import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Phone, CheckCircle2, AlertCircle, Clock, MapPin, Sparkles, MessageCircle } from 'lucide-react';
import { COMPANY_INFO } from '@/constants/assets';
import { SectionLabel } from '@/components/common/SectionLabel';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  movingFrom: string;
  movingTo: string;
  movingDate: string;
  serviceType: string;
  notes: string;
}

export const QuoteSection: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    movingFrom: '',
    movingTo: '',
    movingDate: '',
    serviceType: 'Residential Moving',
    notes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [whatsappLink, setWhatsappLink] = useState('');
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  const validate = () => {
    const errs: Partial<Record<keyof FormData, string>> = {};
    if (!formData.fullName.trim()) {
      errs.fullName = 'Please enter your full name';
    }
    if (!formData.phone.trim()) {
      errs.phone = 'Please enter your phone number';
    } else if (formData.phone.replace(/\D/g, '').length < 7) {
      errs.phone = 'Please enter a valid phone number';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const generateWhatsAppMessage = (data: FormData) => {
    const lines = [
      `🚚 *New Moving Quote Request - Sterling Movers Inc.*`,
      ``,
      `👤 *Name:* ${data.fullName.trim()}`,
      `📞 *Phone:* ${data.phone.trim()}`,
      `✉️ *Email:* ${data.email.trim()}`,
      `📦 *Service:* ${data.serviceType}`,
      `📍 *Moving From:* ${data.movingFrom.trim() || 'Not specified'}`,
      `🏁 *Moving To:* ${data.movingTo.trim() || 'Not specified'}`,
      `📅 *Preferred Date:* ${data.movingDate.trim() || 'Flexible'}`,
      `📝 *Notes/Details:* ${data.notes.trim() || 'None'}`,
    ];
    return encodeURIComponent(lines.join('\n'));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const encoded = generateWhatsAppMessage(formData);
    const waUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encoded}`;
    setWhatsappLink(waUrl);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      // Attempt to open WhatsApp in a new tab
      try {
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } catch (err) {
        console.error('Could not auto-open WhatsApp:', err);
      }
    }, 400);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      phone: '',
      email: '',
      movingFrom: '',
      movingTo: '',
      movingDate: '',
      serviceType: 'Residential Moving',
      notes: '',
    });
    setErrors({});
    setWhatsappLink('');
  };

  return (
    <section id="quote" className="py-20 lg:py-32 bg-[#F7F9FC] relative overflow-hidden">
      {/* Background glow elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#2385E8]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-[#1769C2]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Context & Direct Actions */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <SectionLabel className="mb-4">
              Get an Estimate
            </SectionLabel>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#071426] tracking-tight leading-[1.12] mb-5">
              Let's talk about your move.
            </h2>

            <p className="text-base sm:text-lg text-sterling-text-muted leading-relaxed mb-8">
              Tell us what you're moving, where you're moving from and to, and your moving timeline. Your quote request is formatted and sent straight to our Edmonton team via WhatsApp for the quickest response.
            </p>

            {/* Direct Contact Cards */}
            <div className="w-full p-6 sm:p-8 rounded-3xl bg-white border border-[#0A1B31]/10 shadow-[0_10px_30px_rgba(7,20,38,0.05)] mb-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#1769C2] mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Fast Direct Contact</span>
              </div>
              <h3 className="text-xl font-bold text-[#071426] mb-2">
                Talk directly with Sterling Movers
              </h3>
              <p className="text-sm text-sterling-text-muted mb-5 leading-relaxed">
                Connect with our local Edmonton dispatch team instantly by phone or WhatsApp message.
              </p>
              
              <div className="flex flex-col gap-3">
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent('Hi Sterling Movers! I would like to inquire about a moving quote in Edmonton.')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base transition-all duration-200 shadow-sm hover:scale-[1.01] active:scale-[0.99]"
                >
                  <MessageCircle className="w-5 h-5 fill-current" />
                  <span>Chat on WhatsApp ({COMPANY_INFO.phone})</span>
                </a>

                <a
                  href={COMPANY_INFO.phoneTel}
                  className="inline-flex items-center justify-center gap-2.5 w-full py-3.5 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-semibold text-base transition-all duration-200 shadow-sm"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Call {COMPANY_INFO.phone}</span>
                </a>
              </div>
            </div>

            {/* Reassurance features */}
            <div className="flex flex-col gap-3 text-xs sm:text-sm text-sterling-text-muted">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#1769C2] shrink-0" />
                <span>Instant dispatch via WhatsApp & direct phone response</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#1769C2] shrink-0" />
                <span>Local Edmonton movers based in Alberta</span>
              </div>
            </div>
          </div>

          {/* Right Column: Quote Request Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-10 lg:p-12 border border-[#0A1B31]/10 shadow-[0_20px_50px_rgba(7,20,38,0.06)] relative">
              
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="py-8 sm:py-12 flex flex-col items-center text-center"
                  >
                    <div className="w-20 h-20 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 shadow-inner">
                      <CheckCircle2 className="w-10 h-10 stroke-[2.5]" />
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-bold text-[#071426] mb-3">
                      Quote Prepared for WhatsApp!
                    </h3>

                    <p className="text-base text-sterling-text-muted max-w-md leading-relaxed mb-8">
                      Your moving details have been formatted and sent to Sterling Movers Inc. on WhatsApp (<span className="font-semibold text-[#071426]">{COMPANY_INFO.phone}</span>).
                    </p>

                    <div className="flex flex-col gap-3 w-full max-w-md mb-6">
                      <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2.5 w-full py-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-base transition-all duration-200 shadow-md hover:scale-[1.02] active:scale-[0.98]"
                      >
                        <MessageCircle className="w-5 h-5 fill-current" />
                        <span>Send Message in WhatsApp Now</span>
                      </a>

                      <a
                        href={COMPANY_INFO.phoneTel}
                        className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#0A1B31] text-white font-semibold text-sm hover:bg-[#1769C2] transition-colors"
                      >
                        <Phone className="w-4 h-4 fill-current" />
                        <span>Prefer to Call? {COMPANY_INFO.phone}</span>
                      </a>
                    </div>

                    <button
                      onClick={handleReset}
                      className="text-sm font-semibold text-sterling-text-muted hover:text-[#071426] underline-offset-4 hover:underline py-2"
                    >
                      Submit another request
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h3 className="text-2xl font-bold text-[#071426]">
                          Request a Moving Quote
                        </h3>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-[#25D366]/10 text-[#128C7E] border border-[#25D366]/20">
                          <MessageCircle className="w-3.5 h-3.5" />
                          via WhatsApp
                        </span>
                      </div>
                      <p className="text-sm text-sterling-text-muted">
                        Fill in your moving details below to instantly send your quote inquiry to our team.
                      </p>
                    </div>

                    {/* Full Name & Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="e.g. Alexander Smith"
                          className={`w-full px-4 py-3 rounded-xl bg-white border ${
                            errors.fullName ? 'border-red-500' : 'border-[#CBD3DC]'
                          } text-[#071426] placeholder-[#9CA8B5] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all`}
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                          Phone Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="e.g. 825-556-5488"
                          className={`w-full px-4 py-3 rounded-xl bg-white border ${
                            errors.phone ? 'border-red-500' : 'border-[#CBD3DC]'
                          } text-[#071426] placeholder-[#9CA8B5] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all`}
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                            <AlertCircle className="w-3 h-3" /> {errors.phone}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. alex@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-white border ${
                          errors.email ? 'border-red-500' : 'border-[#CBD3DC]'
                        } text-[#071426] placeholder-[#9CA8B5] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-500 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Moving From & To */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="movingFrom" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                          Moving From (Origin)
                        </label>
                        <input
                          id="movingFrom"
                          type="text"
                          value={formData.movingFrom}
                          onChange={(e) => setFormData({ ...formData, movingFrom: e.target.value })}
                          placeholder="e.g. Downtown Edmonton / Oliver"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#CBD3DC] text-[#071426] placeholder-[#9CA8B5] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="movingTo" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                          Moving To (Destination)
                        </label>
                        <input
                          id="movingTo"
                          type="text"
                          value={formData.movingTo}
                          onChange={(e) => setFormData({ ...formData, movingTo: e.target.value })}
                          placeholder="e.g. Windermere / St. Albert"
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#CBD3DC] text-[#071426] placeholder-[#9CA8B5] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all"
                        />
                      </div>
                    </div>

                    {/* Preferred Date & Service Type */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="movingDate" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                          Preferred Moving Date
                        </label>
                        <input
                          id="movingDate"
                          type="date"
                          value={formData.movingDate}
                          onChange={(e) => setFormData({ ...formData, movingDate: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#CBD3DC] text-[#071426] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all"
                        />
                      </div>

                      <div>
                        <label htmlFor="serviceType" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                          What do you need help with?
                        </label>
                        <select
                          id="serviceType"
                          value={formData.serviceType}
                          onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl bg-white border border-[#CBD3DC] text-[#071426] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all"
                        >
                          <option value="Residential Moving">Residential Moving (Full Service)</option>
                          <option value="Loading & Unloading">Loading & Unloading Support</option>
                          <option value="Packing & Preparation">Packing & Box Preparation</option>
                          <option value="Heavy Item Transport">Heavy Item / Furniture Relocation</option>
                          <option value="Other Moving Needs">Other Custom Moving Needs</option>
                        </select>
                      </div>
                    </div>

                    {/* Notes / Details */}
                    <div>
                      <label htmlFor="notes" className="block text-xs font-bold uppercase tracking-wider text-[#071426] mb-1.5">
                        Additional Details or Questions (Optional)
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        placeholder="Tell us about stairs, large furniture, or special timing requirements..."
                        className="w-full px-4 py-3 rounded-xl bg-white border border-[#CBD3DC] text-[#071426] placeholder-[#9CA8B5] text-sm focus:outline-none focus:ring-2 focus:ring-[#2385E8] focus:border-transparent transition-all resize-none"
                      />
                    </div>

                    {/* Submit button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2.5 py-4 rounded-full bg-[#0A1B31] hover:bg-[#1769C2] text-white font-bold text-base transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] cursor-pointer mt-2 group"
                    >
                      {loading ? (
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <span>Send Quote Request via WhatsApp</span>
                          <MessageCircle className="w-5 h-5 fill-current text-[#25D366]" />
                        </>
                      )}
                    </button>

                    <p className="text-center text-xs text-sterling-text-muted mt-1">
                      Direct connection to Sterling Movers Inc. WhatsApp (+1 825-556-5488).
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
