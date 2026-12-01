import React from 'react';
import { ConverterPageConfig } from '../data/converters';
import { CONVERTER_CONTENT } from '../data/converterContent';

interface ContentSectionProps {
  converter: ConverterPageConfig;
}

export const ContentSection: React.FC<ContentSectionProps> = ({ converter }) => {
  const entry = CONVERTER_CONTENT[converter.slug];
  if (!entry || !entry.explanation.trim()) {
    return null;
  }

  const displayFormula = entry.formula.trim() || converter.formulaText;
  const visibleFaqs = entry.faqs.slice(0, 3);

  return (
    <section
      aria-label={`${entry.unitA} to ${entry.unitB} guide`}
      className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/12 dark:border-white/10 p-6 sm:p-8 space-y-6"
    >
      <div className="space-y-3">
        <h2 className="text-xl sm:text-2xl font-bold text-[#1F2A44] dark:text-white">
          How {entry.unitA} to {entry.unitB} conversion works
        </h2>
        <div className="p-4 rounded-xl bg-[#F6F8FA] dark:bg-[#0F1626] border border-[#1F2A44]/15 dark:border-white/15">
          <code className="text-base sm:text-lg font-bold font-mono-tabular text-[#1F2A44] dark:text-[#F2C94C]">
            {displayFormula}
          </code>
        </div>
        <p className="text-sm sm:text-base text-[#1F2A44]/85 dark:text-slate-300 leading-relaxed">
          {entry.explanation}
        </p>
      </div>

      {entry.example.trim() && (
        <div className="space-y-2 pt-4 border-t border-[#1F2A44]/10 dark:border-white/10">
          <h2 className="text-lg sm:text-xl font-bold text-[#1F2A44] dark:text-white">
            Example: convert {entry.exampleValue ?? 5} {entry.unitA} to {entry.unitB}
          </h2>
          <p className="text-sm sm:text-base text-[#1F2A44]/85 dark:text-slate-300 leading-relaxed">
            {entry.example}
          </p>
        </div>
      )}

      {visibleFaqs.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-[#1F2A44]/10 dark:border-white/10">
          <h2 className="text-lg sm:text-xl font-bold text-[#1F2A44] dark:text-white">
            Frequently Asked Questions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {visibleFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-[#F6F8FA] dark:bg-[#0F1626] border border-[#1F2A44]/10 dark:border-white/10 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-[#1F2A44] dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-[#1F2A44]/80 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
