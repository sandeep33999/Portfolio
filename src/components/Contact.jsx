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
import MagneticButton from './MagneticButton';

const Contact = () => {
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

  return (
    <section id="contact" className="pt-10 pb-14 sm:pt-12 sm:pb-16 px-4 sm:px-6 max-w-6xl mx-auto w-full min-w-0 relative z-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-10">
          <h2 className="text-[clamp(1.85rem,3vw,2.35rem)] font-bold text-[#18181b] leading-tight">
            Get In Touch
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-[#52525b] text-base sm:text-lg leading-relaxed">
              My inbox is always open for software engineering roles, machine learning or quantum
              research collaborations, and technical discussions.
            </p>

            <motion.div
              whileHover={{ y: -3 }}
              className="panel-surface rounded-2xl p-5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="p-2.5 rounded-xl bg-[#eef7df] text-[#1d4ed8] border border-black/10 shrink-0">
                  <FiMail size={18} />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-[#52525b] font-medium">Direct Email</p>
                  <p className="text-sm font-semibold text-[#18181b] truncate">{email}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#eef7df] hover:bg-[#1d4ed8] hover:text-white text-[#18181b] border border-black/10 transition-colors cursor-pointer"
              >
                {copied ? <FiCheck size={14} className="text-emerald-600" /> : <FiCopy size={14} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </motion.div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton>
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl panel-surface text-sm font-semibold text-[#18181b] hover:text-[#1d4ed8] hover:border-[#1d4ed8]/40 transition-colors"
                >
                  <FiGithub size={16} />
                  <span>GitHub</span>
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl panel-surface text-sm font-semibold text-[#18181b] hover:text-[#1d4ed8] hover:border-[#1d4ed8]/40 transition-colors"
                >
                  <FiLinkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-7 panel-surface p-6 sm:p-8 rounded-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-[#3f3f46] mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#f7fbf1] border border-black/10 rounded-xl px-4 py-3 text-sm text-[#18181b] placeholder:text-[#71717a] focus:outline-none focus:bg-white focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/15 transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-[#3f3f46] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-[#f7fbf1] border border-black/10 rounded-xl px-4 py-3 text-sm text-[#18181b] placeholder:text-[#71717a] focus:outline-none focus:bg-white focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/15 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-[#3f3f46] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-[#f7fbf1] border border-black/10 rounded-xl px-4 py-3 text-sm text-[#18181b] placeholder:text-[#71717a] focus:outline-none focus:bg-white focus:border-[#1d4ed8] focus:ring-2 focus:ring-[#1d4ed8]/15 transition-colors resize-none"
                  placeholder="Write your message here..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#18181b] text-white hover:bg-[#1d4ed8] disabled:opacity-60 font-semibold text-sm sm:text-base py-3.5 px-6 rounded-xl transition-all duration-200 cursor-pointer shadow-sm"
              >
                <FiSend size={16} />
                <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
              </button>

              {status.text && (
                <div
                  role="status"
                  className={`flex items-center justify-center gap-2 text-sm font-medium pt-1 ${
                    status.type === 'success'
                      ? 'text-emerald-700'
                      : status.type === 'error'
                        ? 'text-rose-600'
                        : 'text-[#1d4ed8]'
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
