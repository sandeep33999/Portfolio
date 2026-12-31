import { FiArrowUp } from 'react-icons/fi';

const Footer = () => (
  <footer className="mt-14 pt-6 pb-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-[0.875rem] text-[var(--color-text-dim)]">
    <p>©{new Date().getFullYear()} All rights reserved.</p>
    <div className="flex items-center gap-4">
      <span>Live &amp; Let Live</span>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--color-border)] text-[0.875rem] text-[var(--color-text-muted)] hover:text-[var(--color-text-main)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer"
      >
        <span>Top</span>
        <FiArrowUp size={14} />
      </button>
    </div>
  </footer>
);

export default Footer;
