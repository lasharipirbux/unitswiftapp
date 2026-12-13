import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ConverterPageConfig,
  CONVERTERS,
  UNITS,
  formatConvertedNumber,
} from '../data/converters';

interface RelatedConvertersProps {
  currentConverter: ConverterPageConfig;
  navigate?: (to: string, options?: { preserveInput?: string; scrollToId?: string }) => void;
}

const RELATED_COUNT = 8;

function getDimensionKey(conv: ConverterPageConfig): string {
  const fromU = UNITS[conv.fromUnitId];
  return fromU?.dimensionGroup || fromU?.category || conv.category;
}

const DIMENSION_LABELS: Record<string, string> = {
  weight: 'weight & mass',
  length: 'length & distance',
  temperature: 'temperature',
  volume: 'volume & liquid',
  speed: 'speed',
  area: 'area & land',
  data: 'digital data',
  pressure: 'pressure',
  time: 'time',
};

export function getReverseConverter(currentConverter: ConverterPageConfig): ConverterPageConfig | undefined {
  return CONVERTERS.find(
    (c) =>
      c.slug !== currentConverter.slug &&
      (c.slug === currentConverter.reverseSlug ||
        (c.fromUnitId === currentConverter.toUnitId && c.toUnitId === currentConverter.fromUnitId))
  );
}

// Curated 4-6 related converter links for the 20 previously low-linked pages
// and closely related donor converters so every target receives 2-3+ extra internal links.
const CURATED_RELATED_SLUGS: Record<string, string[]> = {
  // 20 target pages (4-6 closely related converters, including reverse converter)
  'inch-to-meter': ['meter-to-inch', 'inch-to-cm', 'cm-to-inch', 'feet-to-meter', 'meter-to-feet'],
  'meter-to-inch': ['inch-to-meter', 'meter-to-feet', 'feet-to-meter', 'meter-to-cm', 'cm-to-inch'],
  'gram-to-masha': ['masha-to-gram', 'gram-to-ratti', 'ratti-to-gram', 'gram-to-tola', 'tola-to-gram'],
  'gram-to-ratti': ['ratti-to-gram', 'gram-to-masha', 'masha-to-gram', 'gram-to-carat', 'tola-to-gram'],
  'seer-to-grams': ['grams-to-seer', 'seer-to-kg', 'kg-to-seer', 'seer-to-pounds', 'maund-to-kg'],
  'grams-to-seer': ['seer-to-grams', 'kg-to-seer', 'seer-to-kg', 'gram-to-kg', 'pounds-to-seer'],
  'maund-to-pounds': ['pounds-to-maund', 'maund-to-kg', 'kg-to-maund', 'seer-to-pounds', 'pounds-to-kg'],
  'pounds-to-maund': ['maund-to-pounds', 'kg-to-maund', 'maund-to-kg', 'pounds-to-seer', 'pounds-to-kg'],
  'stone-to-kg': ['kg-to-stone', 'stone-to-pounds', 'pounds-to-stone', 'kg-to-pounds', 'pounds-to-kg'],
  'kg-to-stone': ['stone-to-kg', 'pounds-to-stone', 'stone-to-pounds', 'kg-to-pounds', 'pounds-to-kg'],
  'stone-to-pounds': ['pounds-to-stone', 'stone-to-kg', 'kg-to-stone', 'pounds-to-kg', 'kg-to-pounds'],
  'pounds-to-stone': ['stone-to-pounds', 'kg-to-stone', 'stone-to-kg', 'pounds-to-kg', 'pounds-to-maund'],
  'gaz-to-inches': ['inches-to-gaz', 'gaz-to-yards', 'yards-to-gaz', 'gaz-to-feet', 'gaz-to-meter', 'meter-to-gaz'],
  'inches-to-gaz': ['gaz-to-inches', 'yards-to-gaz', 'gaz-to-yards', 'feet-to-gaz', 'yard-to-inch', 'yard-to-feet'],
  'gaz-to-yards': ['yards-to-gaz', 'gaz-to-inches', 'inches-to-gaz', 'gaz-to-feet', 'yard-to-cm', 'cm-to-yard'],
  'yards-to-gaz': ['gaz-to-yards', 'inches-to-gaz', 'gaz-to-inches', 'feet-to-gaz', 'cm-to-yard', 'yard-to-cm'],
  'psi-to-bar': ['bar-to-psi'],
  'bar-to-psi': ['psi-to-bar'],
  'tbsp-to-tsp': ['tsp-to-tbsp', 'tbsp-to-ml', 'tsp-to-ml', 'cup-to-ml', 'ml-to-cup'],
  'tsp-to-tbsp': ['tbsp-to-tsp', 'tsp-to-ml', 'tbsp-to-ml', 'cup-to-ml', 'ml-to-cup'],

  // Closely related existing donor pages linking TO low-link targets (<= 6 links each, strictly same dimension)
  'inch-to-cm': ['cm-to-inch', 'inch-to-feet', 'inch-to-mm', 'inch-to-meter', 'meter-to-inch', 'cm-to-feet'],
  'cm-to-inch': ['inch-to-cm', 'cm-to-feet', 'cm-to-meter', 'inch-to-meter', 'meter-to-inch', 'mm-to-cm'],
  'inch-to-feet': ['feet-to-inch', 'inch-to-cm', 'feet-to-meter', 'inch-to-meter', 'meter-to-inch', 'yard-to-inch'],
  'yard-to-meter': ['meter-to-yard', 'yard-to-feet', 'feet-to-yard', 'yard-to-inch', 'yard-to-cm', 'feet-to-meter'],
  'meter-to-yard': ['yard-to-meter', 'yard-to-feet', 'feet-to-yard', 'meter-to-feet', 'meter-to-gaz', 'gaz-to-meter'],
  'yard-to-inch': ['inch-to-feet', 'feet-to-inch', 'yard-to-feet', 'feet-to-yard', 'inches-to-gaz', 'yard-to-meter'],
  'meter-to-feet': ['feet-to-meter', 'meter-to-cm', 'meter-to-yard', 'meter-to-gaz', 'feet-to-yard', 'yard-to-feet'],
  'meter-to-cm': ['cm-to-meter', 'meter-to-feet', 'meter-to-yard', 'meter-to-inch', 'meter-to-km', 'meter-to-gaz'],
  'cm-to-mm': ['mm-to-cm', 'cm-to-inch', 'cm-to-feet', 'cm-to-meter', 'cm-to-yard', 'meter-to-cm'],
  'miles-to-km': ['km-to-miles', 'miles-to-feet', 'miles-to-meter', 'km-to-meter', 'meter-to-km', 'feet-to-miles'],
  'km-to-meter': ['meter-to-km', 'km-to-miles', 'km-to-feet', 'miles-to-meter', 'miles-to-km', 'feet-to-km'],
  'gaz-to-feet': ['feet-to-gaz', 'gaz-to-meter', 'gaz-to-inches', 'gaz-to-yards', 'inches-to-gaz', 'feet-to-meter'],
  'feet-to-gaz': ['gaz-to-feet', 'meter-to-gaz', 'inches-to-gaz', 'yards-to-gaz', 'gaz-to-yards', 'feet-to-yard'],
  'gaz-to-meter': ['meter-to-gaz', 'gaz-to-feet', 'gaz-to-inches', 'gaz-to-yards', 'yards-to-gaz', 'yard-to-meter'],
  'meter-to-gaz': ['gaz-to-meter', 'feet-to-gaz', 'inches-to-gaz', 'yards-to-gaz', 'gaz-to-inches', 'meter-to-yard'],
  'tola-to-gram': ['gram-to-tola', 'tola-to-kg', 'gram-to-masha', 'gram-to-ratti', 'masha-to-gram', 'ratti-to-gram'],
  'gram-to-tola': ['tola-to-gram', 'gram-to-masha', 'gram-to-ratti', 'gram-to-carat', 'kg-to-tola', 'tola-to-carat'],
  'masha-to-gram': ['gram-to-masha', 'ratti-to-gram', 'gram-to-ratti', 'tola-to-gram', 'gram-to-tola', 'gram-to-carat'],
  'ratti-to-gram': ['gram-to-ratti', 'masha-to-gram', 'gram-to-masha', 'tola-to-gram', 'carat-to-gram', 'gram-to-carat'],
  'carat-to-gram': ['gram-to-carat', 'tola-to-carat', 'carat-to-tola', 'gram-to-ratti', 'ratti-to-gram', 'tola-to-mg'],
  'gram-to-carat': ['carat-to-gram', 'carat-to-tola', 'tola-to-carat', 'gram-to-masha', 'gram-to-ratti', 'tola-to-mg'],
  'gram-to-kg': ['kg-to-gram', 'gram-to-mg', 'mg-to-gram', 'kg-to-mg', 'mg-to-kg', 'gram-to-ounce'],
  'kg-to-gram': ['gram-to-kg', 'kg-to-mg', 'mg-to-kg', 'gram-to-mg', 'mg-to-gram', 'kg-to-pounds'],
  'gram-to-ounce': ['ounce-to-gram', 'gram-to-mg', 'mg-to-gram', 'gram-to-kg', 'gram-to-pounds', 'gram-to-carat'],
  'ounce-to-gram': ['gram-to-ounce', 'gram-to-mg', 'mg-to-gram', 'ounce-to-kg', 'ounce-to-pounds', 'gram-to-tola'],
  'kg-to-ounce': ['ounce-to-kg', 'kg-to-gram', 'kg-to-pounds', 'kg-to-mg', 'kg-to-tola', 'kg-to-ton'],
  'ounce-to-kg': ['kg-to-ounce', 'ounce-to-gram', 'ounce-to-pounds', 'tola-to-kg', 'mg-to-kg', 'ton-to-kg'],
  'pounds-to-grams': ['gram-to-pounds', 'pounds-to-kg', 'pounds-to-ounce', 'ton-to-pounds', 'maund-to-pounds', 'pounds-to-maund'],
  'gram-to-pounds': ['pounds-to-grams', 'gram-to-kg', 'gram-to-mg', 'mg-to-gram', 'tola-to-kg', 'kg-to-tola'],
  'pounds-to-ounce': ['ounce-to-pounds', 'pounds-to-kg', 'pounds-to-grams', 'ton-to-pounds', 'kg-to-ton', 'pounds-to-stone'],
  'seer-to-kg': ['kg-to-seer', 'seer-to-grams', 'grams-to-seer', 'seer-to-pounds', 'maund-to-kg', 'kg-to-maund'],
  'kg-to-seer': ['seer-to-kg', 'grams-to-seer', 'seer-to-grams', 'kg-to-maund', 'pounds-to-seer', 'maund-to-kg'],
  'seer-to-pounds': ['pounds-to-seer', 'seer-to-kg', 'seer-to-grams', 'maund-to-pounds', 'pounds-to-maund', 'kg-to-pounds'],
  'maund-to-kg': ['kg-to-maund', 'maund-to-pounds', 'pounds-to-maund', 'seer-to-kg', 'kg-to-seer', 'kg-to-pounds'],
  'kg-to-maund': ['maund-to-kg', 'pounds-to-maund', 'maund-to-pounds', 'kg-to-seer', 'seer-to-kg', 'pounds-to-kg'],
  'pounds-to-seer': ['seer-to-pounds', 'pounds-to-maund', 'maund-to-pounds', 'kg-to-seer', 'grams-to-seer', 'seer-to-grams'],
  'kg-to-pounds': ['pounds-to-kg', 'kg-to-stone', 'stone-to-kg', 'kg-to-gram', 'pounds-to-grams', 'kg-to-ounce'],
  'pounds-to-kg': ['kg-to-pounds', 'pounds-to-stone', 'stone-to-pounds', 'pounds-to-ounce', 'pounds-to-grams', 'kg-to-stone'],
  'ton-to-kg': ['kg-to-ton', 'ton-to-pounds', 'stone-to-kg', 'kg-to-stone', 'kg-to-pounds', 'pounds-to-kg'],
  'ton-to-pounds': ['ton-to-kg', 'kg-to-ton', 'stone-to-pounds', 'pounds-to-stone', 'maund-to-pounds', 'pounds-to-maund'],
  'kmh-to-ms': ['ms-to-kmh', 'kmh-to-mph', 'mph-to-kmh', 'ms-to-knots', 'knots-to-kmh'],
  'ms-to-kmh': ['kmh-to-ms', 'mph-to-kmh', 'kmh-to-mph', 'ms-to-knots', 'knots-to-kmh'],
  'knots-to-kmh': ['ms-to-knots', 'kmh-to-ms', 'ms-to-kmh', 'mph-to-kmh', 'kmh-to-mph'],
  'tbsp-to-ml': ['tsp-to-ml', 'tbsp-to-tsp', 'tsp-to-tbsp', 'cup-to-ml', 'ml-to-cup'],
  'tsp-to-ml': ['tbsp-to-ml', 'tsp-to-tbsp', 'tbsp-to-tsp', 'cup-to-ml', 'ml-to-cup'],
  'cup-to-ml': ['ml-to-cup', 'tbsp-to-ml', 'tsp-to-ml', 'tbsp-to-tsp', 'tsp-to-tbsp'],
};

export function getRelatedConvertersForPage(currentConverter: ConverterPageConfig): ConverterPageConfig[] {
  const currentDim = getDimensionKey(currentConverter);
  const curatedSlugs = CURATED_RELATED_SLUGS[currentConverter.slug];
  if (curatedSlugs && curatedSlugs.length > 0) {
    const bySlug = new Map(CONVERTERS.map((c) => [c.slug, c]));
    const uniqueCurated: ConverterPageConfig[] = [];
    const seenCurated = new Set<string>([currentConverter.slug]);
    for (const targetSlug of curatedSlugs) {
      if (seenCurated.has(targetSlug)) continue;
      const target = bySlug.get(targetSlug);
      if (target && getDimensionKey(target) === currentDim) {
        seenCurated.add(targetSlug);
        uniqueCurated.push(target);
        if (uniqueCurated.length === 6) break;
      }
    }
    return uniqueCurated;
  }

  const reverseConverter = getReverseConverter(currentConverter);

  const candidates = CONVERTERS.filter(
    (c) => c.slug !== currentConverter.slug && getDimensionKey(c) === currentDim
  );

  const scored = candidates.map((c) => {
    let score = 0;
    if (reverseConverter && c.slug === reverseConverter.slug) {
      score += 100000;
    }
    if (c.category === currentConverter.category) {
      score += 10000;
    }
    const sharesUnit =
      c.fromUnitId === currentConverter.fromUnitId ||
      c.toUnitId === currentConverter.toUnitId ||
      c.fromUnitId === currentConverter.toUnitId ||
      c.toUnitId === currentConverter.fromUnitId;
    if (sharesUnit) {
      score += 300;
    }
    if (c.popular) {
      score += 25;
    }
    return { converter: c, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const unique: ConverterPageConfig[] = [];
  const seen = new Set<string>([currentConverter.slug]);
  for (const item of scored) {
    if (!seen.has(item.converter.slug)) {
      seen.add(item.converter.slug);
      unique.push(item.converter);
      if (unique.length === RELATED_COUNT) break;
    }
  }
  return unique;
}

export const RelatedConverters: React.FC<RelatedConvertersProps> = ({
  currentConverter,
  navigate,
}) => {
  const dimensionLabel = useMemo(() => {
    const dim = getDimensionKey(currentConverter);
    return DIMENSION_LABELS[dim] || 'unit';
  }, [currentConverter]);

  const relatedConverters = useMemo(
    () => getRelatedConvertersForPage(currentConverter),
    [currentConverter]
  );
  const hasCuratedLinks = Boolean(CURATED_RELATED_SLUGS[currentConverter.slug]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (navigate) {
      e.preventDefault();
      navigate(path);
    }
  };

  return (
    <section
      aria-labelledby="related-converters-heading"
      className="pt-8 border-t border-[#1F2A44]/10 dark:border-white/10 space-y-4"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2
            id="related-converters-heading"
            className="text-xl sm:text-2xl font-bold text-[#1F2A44] dark:text-white"
          >
            Related Converters
          </h2>
          <p className="text-xs sm:text-sm text-[#1F2A44]/70 dark:text-slate-400">
            Similar {dimensionLabel} converters and quick reverse calculation.
          </p>
        </div>
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="text-xs font-semibold text-[#1F2A44] dark:text-[#F2C94C] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          Back to Home · View all {CONVERTERS.length} converters →
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
        {relatedConverters.map((item) => {
          const fromU = UNITS[item.fromUnitId];
          const toU = UNITS[item.toUnitId];
          const rateText = formatConvertedNumber(item.convert(1));

          return (
            <a
              key={item.slug}
              href={`/${item.slug}`}
              onClick={(e) => handleLinkClick(e, `/${item.slug}`)}
              className="group flex flex-col justify-between p-3.5 sm:p-4 rounded-xl bg-white dark:bg-[#151F33] border border-[#1F2A44]/12 dark:border-white/10 hover:border-[#1F2A44] dark:hover:border-[#F2C94C] shadow-xs hover:shadow-md transition-all duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1.5 text-[11px] font-mono-tabular text-[#1F2A44]/60 dark:text-slate-400">
                  <span className="uppercase tracking-wider">
                    {fromU?.symbol} → {toU?.symbol}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#1F2A44]/40 dark:text-slate-400 group-hover:text-[#1F2A44] dark:group-hover:text-[#F2C94C] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </div>
                <h3 className="text-sm font-bold text-[#1F2A44] dark:text-white group-hover:text-[#1F2A44] dark:group-hover:text-[#F2C94C] group-hover:underline decoration-[#F2C94C] decoration-2 underline-offset-4 transition-colors leading-snug">
                  {hasCuratedLinks
                    ? `Convert ${fromU?.pluralName || item.fromUnitId} to ${toU?.pluralName || item.toUnitId}`
                    : item.title}
                </h3>
              </div>

              <div className="mt-3 pt-2 border-t border-[#1F2A44]/10 dark:border-white/10 text-[11px] font-mono-tabular text-[#1F2A44]/70 dark:text-slate-400 flex items-center justify-between">
                <span>1 {fromU?.symbol}</span>
                <span className="font-semibold text-[#1F2A44] dark:text-[#F2C94C]">
                  {rateText} {toU?.symbol}
                </span>
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
};
