/**
 * Editorial "Conclusion & Future Scope" block using clean Manrope typography
 * and sky / violet / rose / ink tones (no green/yellow text).
 */
const TONE_TEXT_CLASS = {
  teal: 'text-[var(--accent-sky)] font-semibold',
  magenta: 'text-[var(--accent-rose)] font-semibold',
  emerald: 'text-[var(--accent-violet)] font-semibold',
  ink: 'text-[var(--color-text-main)] font-semibold',
};

const ProjectConclusion = ({ conclusion }) => {
  if (!conclusion) return null;

  return (
    <section
      aria-label={conclusion.title || 'Key Findings and Future Scope'}
      className="panel-surface rounded-2xl p-6 sm:p-9 space-y-7"
    >
      {/* Top Row: Key Findings | Future Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {conclusion.keyFindings?.length > 0 && (
          <div className="space-y-3.5">
            <h3 className="text-[1.28rem] font-bold text-[var(--accent-sky)]">
              Key Findings
            </h3>
            <ul className="space-y-2.5 text-[1.04rem] sm:text-[1.08rem] leading-[1.72] text-[var(--color-text-secondary)]">
              {conclusion.keyFindings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[2px] text-[var(--accent-sky)]">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {conclusion.futureScope && (
          <div className="space-y-3.5">
            <h3 className="text-[1.28rem] font-bold text-[var(--accent-violet)]">
              Future Scope
            </h3>
            {conclusion.futureScope.intro && (
              <p className="text-[1.04rem] leading-[1.7] text-[var(--color-text-muted)]">
                {conclusion.futureScope.intro}
              </p>
            )}
            <ul className="space-y-2.5 text-[1.04rem] sm:text-[1.08rem] leading-[1.7]">
              {(conclusion.futureScope.items || []).map((entry, idx) => {
                const text = typeof entry === 'string' ? entry : entry.text;
                const toneClass =
                  (typeof entry === 'object' && TONE_TEXT_CLASS[entry.tone]) ||
                  TONE_TEXT_CLASS.teal;
                return (
                  <li key={idx} className={`flex items-start gap-2.5 ${toneClass}`}>
                    <span aria-hidden="true" className="mt-[1px]">
                      •
                    </span>
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>

      {/* Bottom Row: Efficiency Ranking | Final Remarks */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 pt-4 border-t border-[var(--color-border)]">
        {conclusion.efficiencyRanking?.length > 0 && (
          <div className="space-y-3.5">
            <h3 className="text-[1.28rem] font-bold text-[var(--accent-indigo)]">
              Efficiency Ranking
            </h3>
            <ol className="space-y-2.5 text-[1.06rem] sm:text-[1.1rem] leading-[1.56]">
              {conclusion.efficiencyRanking.map((entry, idx) => {
                const toneClass = TONE_TEXT_CLASS[entry.tone] || TONE_TEXT_CLASS.ink;
                return (
                  <li key={idx} className={`flex items-start gap-2.5 ${toneClass}`}>
                    <span className="shrink-0 font-bold">{idx + 1}.</span>
                    <span>{entry.text}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {conclusion.finalRemarks && (
          <div className="space-y-3.5">
            <h3 className="text-[1.28rem] font-bold text-[var(--accent-rose)]">
              Final Remarks
            </h3>
            <p className="text-[1.04rem] sm:text-[1.08rem] leading-[1.78] text-[var(--color-text-secondary)]">
              {conclusion.finalRemarks}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectConclusion;
