import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiSend,
  FiCheckCircle,
  FiAlertCircle,
  FiCopy,
  FiCheck,
  FiMail,
  FiGithub,
  FiLinkedin,
} from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const Contact = ({ standalone = false }) => {
  const { email, github, linkedin } = portfolioData.personal;
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: 'info', text: 'Sending message...' });

    try {
      const response = await fetch(
        'https://formsubmit.co/ajax/3cb4b287a76f60312bf28a51cf877903',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            message: formData.message,
            _subject: 'New Message from Portfolio Visitor!',
          }),
        }
      );

      if (response.ok) {
        setStatus({
          type: 'success',
          text: 'Message sent successfully! I will get back to you soon.',
        });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus({ type: 'error', text: 'Failed to send message. Please try again.' });
      }
    } catch {
      setStatus({ type: 'error', text: 'Network error occurred. Please try again.' });
    } finally {
      setIsSubmitting(false);
      setTimeout(() => setStatus({ type: '', text: '' }), 5000);
    }
  };

  const HeadingTag = standalone ? 'h1' : 'h2';

  return (
    <section
      id="contact"
      className={`w-full min-w-0 ${standalone ? '' : 'py-10 border-t border-[var(--color-border)]'
        }`}
    >
      <motion.div
        initial={{ opacity: 1, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.04 }}
        transition={{ duration: 0.35 }}
      >
        <div className="mb-6">
          <HeadingTag
            id={standalone ? 'contact-heading' : undefined}
            tabIndex={standalone ? -1 : undefined}
            className={`${standalone
              ? 'text-3xl sm:text-[2.15rem]'
              : 'text-[clamp(1.6rem,2.6vw,2rem)]'
              } font-bold text-[var(--color-text-main)] leading-tight focus:outline-none`}
          >
            Get In Touch
          </HeadingTag>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          <div className="xl:col-span-5 space-y-4">
            <p className="text-[var(--color-text-muted)] text-[1.06rem] sm:text-[1.12rem] leading-[1.74]">
              Open to working and learning in Data Science, ML/DL, Engineering, Quantum &amp; Post-Quantum Cryptography, and emerging quantum technologies. Feel free to reach out!
            </p>

            <div className="panel-surface rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <FiMail size={18} className="text-[var(--color-text-muted)] shrink-0" />
                <div className="min-w-0">
                  <p className="text-[0.84rem] text-[var(--color-text-dim)] font-medium">Direct Email</p>
                  <p className="text-[0.98rem] font-semibold text-[var(--color-text-main)] truncate">
                    {email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[0.88rem] font-medium bg-[var(--color-surface-alt)] hover:bg-[var(--color-text-main)] hover:text-[var(--color-bg)] text-[var(--color-text-main)] border border-[var(--color-border)] transition-colors cursor-pointer"
              >
                {copied ? <FiCheck size={14} className="text-[var(--accent-sky)]" /> : <FiCopy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl panel-surface panel-surface-interactive text-sm font-semibold text-[var(--color-text-main)] hover:text-[var(--color-accent)] transition-colors"
              >
                <FiGithub size={15} />
                <span>GitHub</span>
              </a>
              <a
                href={linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl panel-surface panel-surface-interactive text-sm font-semibold text-[var(--color-text-main)] hover:text-[var(--color-accent)] transition-colors"
              >
                <FiLinkedin size={15} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="xl:col-span-7 panel-surface p-6 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-[0.92rem] font-semibold text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[var(--color-surface-alt)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[1rem] text-[var(--color-text-main)] placeholder:text-[var(--color-text-dim)] focus:outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-text-main)] transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-[0.92rem] font-semibold text-[var(--color-text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[var(--color-surface-alt)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[1rem] text-[var(--color-text-main)] placeholder:text-[var(--color-text-dim)] focus:outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-text-main)] transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-[0.92rem] font-semibold text-[var(--color-text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-[var(--color-surface-alt)] border border-[var(--color-border)] rounded-xl px-4 py-3 text-[1rem] text-[var(--color-text-main)] placeholder:text-[var(--color-text-dim)] focus:outline-none focus:bg-[var(--color-surface)] focus:border-[var(--color-text-main)] transition-colors resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-[var(--color-text-main)] text-[var(--color-bg)] hover:bg-[var(--color-accent)] hover:text-white disabled:opacity-60 font-semibold text-sm py-3 px-6 rounded-xl transition-colors cursor-pointer"
              >
                <FiSend size={15} />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>

              {status.text && (
                <div
                  role="status"
                  className={`flex items-center justify-center gap-2 text-[0.95rem] font-medium pt-1 ${status.type === 'success'
                    ? 'text-[var(--accent-sky)]'
                    : status.type === 'error'
                      ? 'text-[var(--accent-rose)]'
                      : 'text-[var(--color-accent)]'
                    }`}
                >
                  {status.type === 'success' && <FiCheckCircle size={16} />}
                  {status.type === 'error' && <FiAlertCircle size={16} />}
                  <span>{status.text}</span>
                </div>
              )}
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
