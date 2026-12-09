import React, { useMemo } from 'react';
import {
  ArrowRight,
  Landmark,
  Scale,
  Ruler,
  Thermometer,
  Droplets,
  Gauge,
  HardDrive,
  Activity,
  Clock,
} from 'lucide-react';
import {
  CategoryPageConfig,
  CategoryPageIconKey,
  getConvertersForCategoryPage,
} from '../data/categoryPages';

interface CategoryPageProps {
  categoryPage: CategoryPageConfig;
  navigate: (to: string, options?: { preserveInput?: string; scrollToId?: string }) => void;
}

const CATEGORY_PAGE_ICONS: Record<CategoryPageIconKey, React.ComponentType<{ className?: string }>> = {
  land: Landmark,
  weight: Scale,
  length: Ruler,
  temperature: Thermometer,
  volume: Droplets,
  speed: Gauge,
  data: HardDrive,
  pressure: Activity,
  time: Clock,
};

export const CategoryPage: React.FC<CategoryPageProps> = ({ categoryPage, navigate }) => {
  const converters = useMemo(
    () => getConvertersForCategoryPage(categoryPage),
    [categoryPage]
  );

  const IconComponent = CATEGORY_PAGE_ICONS[categoryPage.iconKey];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <header className="space-y-4 max-w-3xl">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#1F2A44] dark:text-slate-300"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="text-[#2D3E63] dark:text-slate-300 hover:text-[#1F2A44] dark:hover:text-[#F2C94C] hover:underline underline-offset-4 transition-colors"
          >
            Home
          </a>
          <span aria-hidden="true" className="text-[#1F2A44]/50 dark:text-slate-400">
            &gt;
          </span>
          <a
            href={`/${categoryPage.slug}`}
            aria-current="page"
            onClick={(e) => handleLinkClick(e, `/${categoryPage.slug}`)}
            className="font-semibold text-[#1F2A44] dark:text-white hover:underline underline-offset-4 transition-colors"
          >
            {categoryPage.heading}
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#F0F6FF] dark:bg-[#1E2D4A] border border-[#1F2A44]/12 dark:border-white/10 text-[#1F2A44] dark:text-[#F2C94C] flex items-center justify-center shrink-0">
            <IconComponent aria-hidden="true" className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold font-mono-tabular text-[#1F2A44]/75 dark:text-[#F2C94C]">
            {converters.length} {converters.length === 1 ? 'Calculator' : 'Calculators'}
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1F2A44] dark:text-white">
          {categoryPage.heading}
        </h1>

        <p className="text-sm sm:text-base text-[#1F2A44]/80 dark:text-slate-300 leading-relaxed">
          {categoryPage.intro}
        </p>
      </header>

      <section aria-label={`${categoryPage.heading} list`} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {converters.map((conv) => (
            <a
              key={conv.slug}
              href={`/${conv.slug}`}
              onClick={(e) => handleLinkClick(e, `/${conv.slug}`)}
              className="group flex items-center justify-between gap-3 p-5 rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 hover:border-[#F2C94C] dark:hover:border-[#F2C94C] transition-colors"
            >
              <div className="min-w-0 space-y-1">
                <span className="block text-sm sm:text-base font-bold text-[#1F2A44] dark:text-white leading-snug">
                  {conv.title}
                </span>
                <span className="block text-xs font-medium font-mono-tabular text-[#1F2A44]/65 dark:text-slate-400">
                  {conv.formulaText}
                </span>
              </div>
              <ArrowRight
                aria-hidden="true"
                className="w-4 h-4 text-[#1F2A44] dark:text-slate-300 group-hover:translate-x-1 transition-transform shrink-0"
              />
            </a>
          ))}
        </div>
      </section>

      {/* Category Guide & Key Benchmark Reference Table */}
      <section className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 overflow-hidden">
        <div className="p-6 sm:p-8 space-y-4 border-b border-[#1F2A44]/10 dark:border-white/10">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F2A44] dark:text-white">
            About {categoryPage.heading}
          </h2>
          <p className="text-sm sm:text-base text-[#1F2A44]/85 dark:text-slate-300 leading-relaxed">
            {categoryPage.guideDetails}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#1F2A44]/10 dark:border-white/10 bg-[#F6F8FA] dark:bg-[#0F1626]/70 text-xs font-semibold text-[#1F2A44] dark:text-slate-300">
                <th className="py-3 px-6 sm:px-8">Unit / Benchmark</th>
                <th className="py-3 px-6 sm:px-8">Exact Equivalent</th>
                <th className="py-3 px-6 sm:px-8">Common Use</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F2A44]/10 dark:divide-white/10 text-sm">
              {categoryPage.benchmarks.map((row) => (
                <tr key={row.label} className="hover:bg-[#F6F8FA]/60 dark:hover:bg-[#0F1626]/40">
                  <td className="py-3 px-6 sm:px-8 font-semibold text-[#1F2A44] dark:text-white">
                    {row.label}
                  </td>
                  <td className="py-3 px-6 sm:px-8 font-mono-tabular font-semibold text-[#1F2A44] dark:text-[#F2C94C]">
                    {row.equivalent}
                  </td>
                  <td className="py-3 px-6 sm:px-8 text-[#1F2A44]/75 dark:text-slate-300">
                    {row.context}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {categoryPage.workedExample && (
        <section className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F2A44] dark:text-white">
            {categoryPage.workedExample.title}
          </h2>

          <div className="p-4 rounded-xl bg-[#F6F8FA] dark:bg-[#0F1626] border border-[#1F2A44]/15 dark:border-white/15">
            <span className="block text-xs font-semibold uppercase tracking-wider text-[#1F2A44]/65 dark:text-slate-400 mb-1">
              Conversion Formula
            </span>
            <code className="text-base sm:text-lg font-bold font-mono-tabular text-[#1F2A44] dark:text-[#F2C94C]">
              {categoryPage.workedExample.formula}
            </code>
          </div>

          <div className="p-5 rounded-xl bg-[#F2C94C]/15 dark:bg-[#19253D] border border-[#F2C94C]/50 dark:border-[#F2C94C]/30 space-y-1.5">
            <h3 className="text-sm sm:text-base font-bold text-[#1F2A44] dark:text-[#F2C94C]">
              Step-by-Step Calculation
            </h3>
            <p className="text-sm text-[#1F2A44]/90 dark:text-slate-200 leading-relaxed">
              {categoryPage.workedExample.explanation}
            </p>
          </div>
        </section>
      )}

      {categoryPage.referenceList && (
        <section className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F2A44] dark:text-white">
            {categoryPage.referenceList.title}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {categoryPage.referenceList.items.map((item) => (
              <li
                key={item.label}
                className="p-4 rounded-xl bg-[#F6F8FA] dark:bg-[#0F1626] border border-[#1F2A44]/10 dark:border-white/10 space-y-1"
              >
                <span className="block text-sm font-bold font-mono-tabular text-[#1F2A44] dark:text-[#F2C94C]">
                  {item.label}
                </span>
                <span className="block text-xs text-[#1F2A44]/75 dark:text-slate-300 leading-relaxed">
                  {item.detail}
                </span>
              </li>
            ))}
          </ul>
          {categoryPage.referenceList.note && (
            <p className="text-xs sm:text-sm font-medium text-[#1F2A44]/85 dark:text-[#F2C94C] bg-[#F2C94C]/15 dark:bg-[#F2C94C]/10 border border-[#F2C94C]/45 rounded-xl px-4 py-3">
              {categoryPage.referenceList.note}
            </p>
          )}
        </section>
      )}

      {categoryPage.faqs && categoryPage.faqs.length > 0 && (
        <section className="rounded-2xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/15 dark:border-white/15 p-6 sm:p-8 space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-[#1F2A44] dark:text-white">
            Frequently Asked Questions (FAQs)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {categoryPage.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="p-5 rounded-xl bg-[#F6F8FA] dark:bg-[#0F1626] border border-[#1F2A44]/10 dark:border-white/10 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#1F2A44] dark:text-white">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-[#1F2A44]/80 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
