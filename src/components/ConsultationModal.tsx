import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Calendar,
  MessageSquare,
  Phone,
  ArrowRight,
  CheckCircle2,
  Clock,
  UserCheck,
  Send,
  ExternalLink
} from 'lucide-react';
import { COMPANY_INFO, SERVICE_OPTIONS, BUDGET_RANGES } from '../config/solitaData';
import { recordNewInquiry } from '../lib/adminStorage';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode: boolean;
  initialTopic?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  darkMode,
  initialTopic
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState(initialTopic || SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState('Within 2-4 weeks');
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [preferredMode, setPreferredMode] = useState<'Google Meet' | 'WhatsApp' | 'Phone Call'>('Google Meet');
  const [notes, setNotes] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Please provide your name, email, and phone number.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const fullMessage = `[PROJECT & SOLUTION CONSULTATION REQUEST]
Preferred Meeting Mode: ${preferredMode}
Estimated Timeline: ${timeline}
Topic/Focus: ${topic}
Client Notes: ${notes.trim() || 'No specific notes provided.'}`;

      recordNewInquiry({
        name: name.trim(),
        company: company.trim() || 'Independent / Confidential',
        email: email.trim(),
        phone: phone.trim(),
        serviceNeeded: `[Consultation] ${topic}`,
        budgetRange: budget,
        message: fullMessage
      });

      setIsSubmitting(false);
      setSubmitted(true);
    } catch (err) {
      console.error('Error saving consultation inquiry:', err);
      setIsSubmitting(false);
      setError('An error occurred while saving your request. Please connect directly via WhatsApp.');
    }
  };

  const handleReset = () => {
    setName('');
    setCompany('');
    setEmail('');
    setPhone('');
    setNotes('');
    setSubmitted(false);
    setError(null);
    onClose();
  };

  const generateWhatsAppUrl = () => {
    const rawNumber = COMPANY_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '');
    const text = encodeURIComponent(
      `Hi Sonu / Solita Solutions team,\n\nI would like to schedule a Project & Solution Consultation for our business.\n\n*Name:* ${name || 'Prospective Client'}\n*Company:* ${company || 'N/A'}\n*Area of Interest:* ${topic}\n*Preferred Mode:* ${preferredMode}\n*Timeline:* ${timeline}`
    );
    return `https://wa.me/${rawNumber}?text=${text}`;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto"
    >
      <div
        className={`relative w-full max-w-2xl my-6 rounded-3xl border p-5 sm:p-8 max-h-[92vh] overflow-y-auto transition-all shadow-2xl ${
          darkMode
            ? 'bg-[#0D0D0E] border-zinc-800 text-zinc-100 shadow-indigo-950/20'
            : 'bg-white border-zinc-200 text-zinc-900 shadow-xl'
        }`}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleReset}
          aria-label="Close consultation modal"
          className={`absolute top-5 right-5 p-2 rounded-full border transition-colors cursor-pointer ${
            darkMode
              ? 'border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white'
              : 'border-zinc-200 hover:bg-zinc-100 text-zinc-600'
          }`}
        >
          <X className="w-4 h-4" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold tracking-widest bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <Sparkles className="w-3 h-3 text-indigo-400" />
                <span>Founder-Led Advisory</span>
              </span>
              <span className="text-zinc-600">•</span>
              <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 flex items-center gap-1">
                <Clock className="w-3 h-3" />
                <span>30-Min Technical Scoping</span>
              </span>
            </div>

            <h2
              id="consultation-modal-title"
              className={`text-2xl sm:text-3xl font-bold tracking-tight mb-2 ${
                darkMode ? 'text-white' : 'text-zinc-950'
              }`}
            >
              Project & Solution Consultation
            </h2>

            <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
              Connect directly with <strong className={darkMode ? 'text-zinc-200' : 'text-zinc-800'}>Sonu Kumar (Founder & CEO)</strong> and our senior engineering team to evaluate architecture feasibility, AI workflows, and cost-efficient delivery roadmaps for your business.
            </p>

            {/* Quick Fast-Track Channel Bar */}
            <div
              className={`p-3.5 rounded-2xl border mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs ${
                darkMode ? 'bg-zinc-900/60 border-zinc-800' : 'bg-zinc-50 border-zinc-200'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold">
                  <MessageSquare className="w-3.5 h-3.5" />
                </div>
                <div>
                  <span className="font-semibold block">Need an immediate answer?</span>
                  <span className="text-[11px] text-zinc-400">Connect via founder direct channels</span>
                </div>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <a
                  href={`https://wa.me/${COMPANY_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                    'Hi Sonu, I would like to schedule a Project & Solution Consultation for our business.'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
                >
                  <span>WhatsApp</span>
                  <ArrowRight className="w-3 h-3" />
                </a>
                <a
                  href={`tel:${COMPANY_INFO.contact.phone}`}
                  className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-xl border font-mono text-[11px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors ${
                    darkMode
                      ? 'border-zinc-700 bg-zinc-850 text-zinc-200 hover:bg-zinc-800'
                      : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100'
                  }`}
                >
                  <Phone className="w-3 h-3 text-indigo-400" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Consultation Intake Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs">
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                    Your Name <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. John Doe"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      darkMode
                        ? 'bg-zinc-900/90 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                    Company / Organization
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="e.g. Acme Tech or Startup"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      darkMode
                        ? 'bg-zinc-900/90 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                    Email Address <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      darkMode
                        ? 'bg-zinc-900/90 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                    Phone / WhatsApp <span className="text-indigo-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      darkMode
                        ? 'bg-zinc-900/90 border-zinc-800 text-white placeholder-zinc-500'
                        : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                    }`}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                    Solution Focus Area
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all ${
                      darkMode
                        ? 'bg-zinc-900 border-zinc-800 text-white'
                        : 'bg-white border-zinc-300 text-zinc-900'
                    }`}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                    <option value="System Architecture & Feasibility">System Architecture & Feasibility</option>
                    <option value="SaaS & Proprietary Platforms (Zellon AI, Vistaro, MissCall)">SaaS Deployment (Zellon AI, Vistaro, MissCall)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                    Preferred Consultation Mode
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(['Google Meet', 'WhatsApp', 'Phone Call'] as const).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setPreferredMode(mode)}
                        className={`py-2 px-1 text-center rounded-xl text-[11px] font-mono font-medium border transition-all ${
                          preferredMode === mode
                            ? 'bg-indigo-600 text-white border-indigo-500 shadow-sm'
                            : darkMode
                            ? 'bg-zinc-900/70 text-zinc-400 border-zinc-800 hover:border-zinc-700'
                            : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                        }`}
                      >
                        {mode}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400 mb-1 font-semibold">
                  Project Context / Specific Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share a brief overview of your workflow challenges, required integrations, or product vision..."
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all resize-none ${
                    darkMode
                      ? 'bg-zinc-900/90 border-zinc-800 text-white placeholder-zinc-500'
                      : 'bg-white border-zinc-300 text-zinc-900 placeholder-zinc-400'
                  }`}
                />
              </div>

              {/* Submit Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto sm:flex-1 py-3.5 px-6 rounded-full bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-indigo-600/30 disabled:opacity-50"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{isSubmitting ? 'Scheduling...' : 'Confirm Consultation Request'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className={`w-full sm:w-auto py-3.5 px-5 rounded-full border text-xs font-mono uppercase tracking-wider transition-colors ${
                    darkMode
                      ? 'border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-900'
                      : 'border-zinc-200 text-zinc-600 hover:bg-zinc-100'
                  }`}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation / Success Screen */
          <div className="text-center py-6 sm:py-8 space-y-5 animate-fadeIn">
            <div className="w-16 h-16 mx-auto rounded-3xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400 font-bold">
                Request Dispatched & Registered
              </span>
              <h3 className={`text-2xl sm:text-3xl font-bold tracking-tight ${darkMode ? 'text-white' : 'text-zinc-950'}`}>
                Consultation Request Confirmed
              </h3>
              <p className={`text-xs sm:text-sm max-w-md mx-auto leading-relaxed ${darkMode ? 'text-zinc-400' : 'text-zinc-600'}`}>
                Thank you, <strong>{name}</strong>. Your consultation details for <strong>{topic}</strong> have been logged directly into the Solita Executive Operations queue.
              </p>
            </div>

            <div
              className={`p-4 rounded-2xl border text-left max-w-md mx-auto text-xs space-y-2 font-mono ${
                darkMode ? 'bg-zinc-900/60 border-zinc-800 text-zinc-300' : 'bg-zinc-50 border-zinc-200 text-zinc-700'
              }`}
            >
              <div className="flex justify-between">
                <span className="text-zinc-500">Host:</span>
                <span className="font-semibold text-indigo-400">Sonu Kumar (Founder & CEO)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Mode:</span>
                <span>{preferredMode}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Contact:</span>
                <span>{email}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-500">Expected Response:</span>
                <span className="text-emerald-400">&lt; 4 Hours</span>
              </div>
            </div>

            {/* Instant WhatsApp Handshake Button */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={generateWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Fast-Track on WhatsApp</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <button
                type="button"
                onClick={handleReset}
                className={`w-full sm:w-auto px-6 py-3 rounded-full border text-xs font-mono uppercase tracking-wider transition-colors ${
                  darkMode
                    ? 'border-zinc-700 bg-zinc-850 text-zinc-200 hover:bg-zinc-800'
                    : 'border-zinc-300 bg-white text-zinc-800 hover:bg-zinc-100'
                }`}
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
