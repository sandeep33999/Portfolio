/**
 * Reusable editorial "Conclusion & Future Scope" block styled after the user's slide,
 * preserving its royal-navy / cobalt / plum / dark-teal / magenta / emerald color hierarchy
 * while adapting cleanly for both light (white) and dark (charcoal) themes.
 */
const TONE_TEXT_CLASS = {
  teal: 'text-[#0f3d3e] dark:text-[#5eead4] font-semibold',
  magenta: 'text-[#b8006e] dark:text-[#f472b6] font-semibold',
  emerald: 'text-[#00a84e] dark:text-[#4ade80] font-semibold',
  ink: 'text-[#09090b] dark:text-[#f4f4f5] font-semibold',
};

const ProjectConclusion = ({ conclusion }) => {
  if (!conclusion) return null;

  return (
    <section
      aria-label={conclusion.title || 'Key Findings and Future Scope'}
      className="panel-surface rounded-2xl p-6 sm:p-9 space-y-6"
    >
      {/* Top Row: Key Findings | Future Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
        {/* Key Findings */}
        {conclusion.keyFindings?.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg sm:text-[1.25rem] font-bold text-[#2d46c4] dark:text-[#818cf8] font-[Georgia,Cambria,serif]">
              Key Findings:
            </h3>
            <ul className="space-y-2 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#2e1a47] dark:text-[#e2d9f3] font-[Georgia,Cambria,serif]">
              {conclusion.keyFindings.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-[2px] text-[var(--color-text-dim)]">
                    •
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Future Scope */}
        {conclusion.futureScope && (
          <div className="space-y-3">
            <h3 className="text-lg sm:text-[1.25rem] font-bold text-[#2d46c4] dark:text-[#818cf8] font-[Georgia,Cambria,serif]">
              Future Scope:
            </h3>
            {conclusion.futureScope.intro && (
              <p className="text-[14px] sm:text-[15px] leading-relaxed text-[var(--color-text-secondary)] font-[Georgia,Cambria,serif]">
                {conclusion.futureScope.intro}
              </p>
            )}
            <ul className="space-y-2 text-[14.5px] sm:text-[15px] leading-relaxed font-[Georgia,Cambria,serif]">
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
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 pt-2">
        {/* Efficiency Ranking */}
        {conclusion.efficiencyRanking?.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-lg sm:text-[1.25rem] font-bold text-[#2d46c4] dark:text-[#818cf8] font-[Georgia,Cambria,serif]">
              Efficiency Ranking:
            </h3>
            <ol className="space-y-2.5 text-[15px] sm:text-[16px] leading-snug font-[Georgia,Cambria,serif]">
              {conclusion.efficiencyRanking.map((entry, idx) => {
                const toneClass = TONE_TEXT_CLASS[entry.tone] || TONE_TEXT_CLASS.ink;
                return (
                  <li key={idx} className={`flex items-start gap-2 ${toneClass}`}>
                    <span className="shrink-0 font-bold">{idx + 1}.</span>
                    <span>{entry.text}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {/* Final Remarks */}
        {conclusion.finalRemarks && (
          <div className="space-y-3">
            <h3 className="text-lg sm:text-[1.25rem] font-bold text-[#2d46c4] dark:text-[#818cf8] font-[Georgia,Cambria,serif]">
              Final Remarks
            </h3>
            <p className="text-[14.5px] sm:text-[15.5px] leading-[1.75] text-[var(--color-text-secondary)] font-[Georgia,Cambria,serif]">
              {conclusion.finalRemarks}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectConclusion;
