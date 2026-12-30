import { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Instagram, Linkedin, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | submitting | sent | error
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus('error');
      setErrorMsg('Please fill out your name, email, and message.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formState),
        });
        if (!res.ok) throw new Error('Request failed');
        setStatus('sent');
        setFormState({ name: '', email: '', message: '' });
        return;
      } catch {
        setStatus('error');
        setErrorMsg('Could not send via endpoint. Please try emailing directly.');
        return;
      }
    }

    // Functional client-side mailto fallback when no backend endpoint is configured
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formState.name}`);
    const body = encodeURIComponent(`${formState.message}\n\nFrom: ${formState.name} (${formState.email})`);
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
    setFormState({ name: '', email: '', message: '' });
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t pt-24 pb-12 sm:pt-32"
      style={{
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-primary)',
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Headline & Direct Channels */}
          <div className="lg:col-span-5">
            <span className="font-mono-tech text-xs uppercase tracking-widest" style={{ color: 'var(--accent-primary)' }}>
              06 / Contact
            </span>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-5xl leading-[1.05]" style={{ color: 'var(--text-primary)' }}>
              Have an idea?
              <br />
              <span style={{ color: 'var(--accent-primary)' }}>Let&apos;s build it.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Open to software engineering opportunities, collaborations, and digital product discussions.
            </p>

            {/* Email & Social Links */}
            <div className="mt-8 space-y-3">
              <a
                href={`mailto:${PROFILE.contact.email}`}
                className="theme-surface flex items-center justify-between rounded-2xl border p-4 transition-all hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                  <span className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                    {PROFILE.contact.email}
                  </span>
                </div>
                <ArrowUpRight className="h-4 w-4" style={{ color: 'var(--text-muted)' }} />
              </a>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {[
                  { label: 'GitHub', href: PROFILE.contact.github, icon: Github },
                  { label: 'LinkedIn', href: PROFILE.contact.linkedin, icon: Linkedin },
                  { label: 'Instagram', href: PROFILE.contact.instagram, icon: Instagram },
                ].map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="theme-surface flex items-center justify-center gap-2 rounded-2xl border py-3.5 text-xs font-semibold transition-all hover:-translate-y-0.5"
                      style={{
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <Icon className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="theme-surface rounded-3xl border p-6 sm:p-8"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block font-mono-tech text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="John Doe"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:ring-2"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block font-mono-tech text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:ring-2"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block font-mono-tech text-xs uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Tell me about your project or idea..."
                  className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:ring-2 resize-y"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>

              {status === 'error' && (
                <p role="alert" className="mt-4 text-xs font-medium text-red-500">
                  {errorMsg}
                </p>
              )}

              {status === 'sent' && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-medium"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent-primary)',
                    color: 'var(--accent-primary)',
                  }}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>Thank you! Your message is ready — I&apos;ll get back to you soon.</span>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="font-mono-tech text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  Configure VITE_CONTACT_ENDPOINT for direct API delivery
                </span>
                <MagneticButton
                  type="submit"
                  disabled={status === 'submitting'}
                  className="gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold cursor-pointer"
                  style={{
                    backgroundColor: 'var(--accent-primary)',
                    color: 'var(--accent-contrast)',
                  }}
                >
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  <Send className="h-4 w-4" />
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>

        {/* Footer Bottom Bar */}
        <div
          className="mt-20 flex flex-col items-center justify-between gap-4 border-t pt-8 sm:flex-row"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Abdul Rahman M. Designed &amp; engineered with dual-theme precision.
          </p>
          <p className="font-mono-tech text-xs" style={{ color: 'var(--text-muted)' }}>
            B.E. CSE • M.I.E.T. Engineering College • Founder of Zetabyt
          </p>
        </div>
      </div>
    </footer>
  );
}
