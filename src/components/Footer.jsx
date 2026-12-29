import { FiArrowUp } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const { name } = portfolioData.personal;

  return (
    <footer className="mt-12 pt-6 pb-8 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--color-text-dim)]">
      <p>©{new Date().getFullYear()} All rights reserved.</p>
      <div className="flex items-center gap-4">
        <span>Live &amp; Let Live !!</span>
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--color-border)] text-[var(--color-text-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-border-strong)] transition-colors cursor-pointer"
        >
          <span>Top</span>
          <FiArrowUp size={12} />
        </button>
      </div>
    </footer>
  );
};

export default Footer;
