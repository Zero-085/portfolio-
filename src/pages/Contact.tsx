import React, { useState } from 'react';
import { Mail, Phone, MapPin, Github, Linkedin, Send, MessageSquare, Terminal } from 'lucide-react';
import { SectionTitle } from '../components/SectionTitle';
import { Button } from '../components/Button';
import { usePortfolio } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const { personal } = usePortfolio();

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate submission sequence
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormState({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <SectionTitle
        title="Contact Registry"
        subtitle="Establish communication logs. Feel free to reach out for analysis projects, work opportunities, or collaborations."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Side: Contact Channels details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
            <h3 className="text-xs font-mono font-semibold uppercase text-amber-500 tracking-wider mb-5">
              // address_nodes
            </h3>

            <div className="space-y-6">
              {/* Location */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-zinc-500 font-mono">LOCATION</span>
                  <span className="text-sm font-semibold text-zinc-200">{personal.location}</span>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-zinc-500 font-mono">EMAIL_LINK</span>
                  <a
                    href={`mailto:${personal.email}`}
                    className="text-sm font-semibold text-zinc-200 hover:text-amber-500 transition-colors"
                  >
                    {personal.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-lg bg-zinc-950 border border-zinc-800 text-zinc-400">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="block text-[10px] text-zinc-500 font-mono">PHONE_LINE</span>
                  <a
                    href={`tel:${personal.phone.replace(/\s+/g, '')}`}
                    className="text-sm font-semibold text-zinc-200 hover:text-amber-500 transition-colors"
                  >
                    {personal.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Social Profiles Panel */}
          <div className="glass-panel p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
            <h3 className="text-xs font-mono font-semibold uppercase text-amber-500 tracking-wider mb-4">
              // public_indexes
            </h3>
            <div className="flex items-center gap-4">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-lg bg-zinc-950 border border-zinc-850 hover:border-zinc-700 text-zinc-300 text-xs font-semibold font-mono transition-colors"
              >
                <Github className="w-4 h-4 text-zinc-400" />
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 flex-1 py-2.5 rounded-lg bg-zinc-950 border border-zinc-850 hover:border-zinc-700 text-zinc-300 text-xs font-semibold font-mono transition-colors"
              >
                <Linkedin className="w-4 h-4 text-zinc-400" />
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        {/* Right Side: Message Submission Form */}
        <div className="lg:col-span-7">
          <div className="glass-panel p-6 sm:p-8 rounded-xl border border-zinc-800 bg-zinc-900/20 relative">
            <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />

            <div className="flex items-center gap-2 text-amber-500 font-mono text-[10px] font-semibold uppercase tracking-wider mb-6 relative">
              <MessageSquare className="w-4 h-4" />
              <span>[ payload_transmission ]</span>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-5 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs font-mono text-zinc-400 uppercase">
                    Sender Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder="Enter name"
                    className="w-full px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950/60 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-mono text-zinc-400 uppercase">
                    Return Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formState.email}
                    onChange={handleInputChange}
                    placeholder="name@domain.com"
                    className="w-full px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950/60 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label htmlFor="subject" className="block text-xs font-mono text-zinc-400 uppercase">
                  Subject Identifier
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  placeholder="Query category / purpose"
                  className="w-full px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950/60 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-sans"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="block text-xs font-mono text-zinc-400 uppercase">
                  Payload Contents (Message)
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder="Provide research task details, question, or request info..."
                  className="w-full px-4 py-2 rounded-lg border border-zinc-800 bg-zinc-950/60 text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-amber-500 transition-colors font-sans resize-none"
                />
              </div>

              {/* Submit Feedback Banner */}
              {submitStatus === 'success' && (
                <div className="p-3.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono flex items-center gap-2">
                  <Terminal className="w-4 h-4 shrink-0" />
                  <span>transmission_status // payload_sent_successfully</span>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-mono flex items-center gap-2">
                  <Terminal className="w-4 h-4 shrink-0" />
                  <span>transmission_status // error_missing_parameters</span>
                </div>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 rounded-full border-2 border-zinc-950 border-t-transparent animate-spin" />
                    <span>Transmitting Payload...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Transmit Signal // Send</span>
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
