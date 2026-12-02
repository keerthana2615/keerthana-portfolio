import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined;

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'mailto_opened' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleCopyDraft = async () => {
    const formatted = `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out your name, email, subject, and message.');
      return;
    }

    if (FORMSPREE_ENDPOINT) {
      setStatus('sending');
      try {
        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ name, email, subject, message }),
        });

        if (!res.ok) {
          throw new Error('Submission failed');
        }

        setStatus('sent');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setErrorMessage('Could not deliver via configured endpoint. Try sending via your mail client below.');
        return;
      }
    }

    // Functional direct mailto composer when no external Formspree endpoint is configured
    const encodedSubject = encodeURIComponent(`[Portfolio] ${subject.trim()}`);
    const encodedBody = encodeURIComponent(
      `Hi Keerthana,\n\nFrom: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${encodedSubject}&body=${encodedBody}`;
    setStatus('mailto_opened');
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-white border-t border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-semibold text-[#2563EB]">06. Contact</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A] text-balance">
                Let’s Connect
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                Open to AI &amp; ML internships, web development collaborations, and technical discussions. Reach out directly or send a message using the form.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              {/* Email Row */}
              <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB] transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[36px] text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* LinkedIn Row */}
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Linkedin className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">LinkedIn</p>
                    <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                      linkedin.com/in/keerthana-hg-183bb7444
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] shrink-0" />
              </a>

              {/* GitHub Row */}
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 hover:border-slate-300 flex items-center justify-between gap-3 transition-colors group"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <Github className="w-4 h-4 text-[#2563EB]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-slate-500">GitHub</p>
                    <p className="text-sm font-semibold text-[#0F172A] group-hover:text-[#2563EB] transition-colors truncate">
                      github.com/hgKeerthana
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={(e) => void handleSubmit(e)}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-[#F8FAFC] border border-slate-200 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full px-4 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, internship opportunity, or inquiry"
                  className="w-full px-4 py-2.5 min-h-[44px] text-sm bg-white border border-slate-300 rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message here..."
                  className="w-full px-4 py-3 text-sm bg-white border border-slate-300 rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] focus:border-transparent"
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="text-sm font-medium text-rose-600">
                  {errorMessage}
                </p>
              )}

              {status === 'sent' && (
                <div role="status" className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900">
                  Message sent successfully. Thank you for reaching out!
                </div>
              )}

              {status === 'mailto_opened' && (
                <div role="status" className="p-4 rounded-xl bg-white border border-slate-200 text-sm text-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>
                    Your email app was opened with a draft addressed to <span className="font-semibold">{PROFILE.email}</span>.
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopyDraft()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#2563EB] bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap shrink-0"
                  >
                    {copiedMessage ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedMessage ? 'Copied Draft' : 'Copy Message'}</span>
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowSetupGuide((prev) => !prev)}
                  aria-expanded={showSetupGuide}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-[#0F172A] transition-colors whitespace-nowrap"
                >
                  <span>Email Delivery Configuration</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform duration-150 ${
                      showSetupGuide ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              {showSetupGuide && (
                <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs leading-relaxed text-slate-600 space-y-2">
                  <p className="font-semibold text-[#0F172A]">
                    How Contact Form Delivery Works
                  </p>
                  <p>
                    By default, clicking <span className="font-medium text-slate-800">Send Message</span> opens your visitor’s default email app pre-filled to <span className="font-mono text-slate-800">{PROFILE.email}</span>.
                  </p>
                  <p>
                    To receive submissions directly in your inbox without opening an email app, create a free form endpoint on Formspree and set{' '}
                    <code className="px-1.5 py-0.5 bg-slate-100 rounded text-slate-800 font-mono">
                      VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/your_form_id
                    </code>{' '}
                    in your environment variables.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
