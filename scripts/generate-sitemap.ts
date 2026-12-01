import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CATEGORIES, CONVERTERS } from '../src/data/converters';
import { CATEGORY_PAGES } from '../src/data/categoryPages';

export const BASE_URL = 'https://unitswift.org';

interface SitemapEntry {
  loc: string;
  lastmod: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getUTCFullYear();
  const month = String(now.getUTCMonth() + 1).padStart(2, '0');
  const day = String(now.getUTCDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function buildSitemapEntries(lastmod = getTodayDateString()): SitemapEntry[] {
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const addEntry = (rawPath: string, changefreq: SitemapEntry['changefreq'], priority: string) => {
    const cleanPath = rawPath === '/' ? '/' : `/${rawPath.replace(/^\/+|\/+$/g, '')}`;
    const loc = cleanPath === '/' ? `${BASE_URL}/` : `${BASE_URL}${cleanPath}`;

    if (loc.includes('://www.')) {
      throw new Error(`Invalid sitemap URL contains www: ${loc}`);
    }
    if (seen.has(loc)) {
      return;
    }
    seen.add(loc);
    entries.push({ loc, lastmod, changefreq, priority });
  };

  // Home page
  addEntry('/', 'weekly', '1.0');

  // 4 Category pages
  for (const categoryPage of CATEGORY_PAGES) {
    addEntry(`/${categoryPage.slug}`, 'weekly', '0.9');
  }

  // All converter pages generated automatically from the live CONVERTERS registry
  for (const converter of CONVERTERS) {
    if (!converter || !converter.slug) continue;
    const slug = converter.slug.trim();
    if (!slug) {
      throw new Error(`Empty converter slug found for "${converter.title}"`);
    }
    addEntry(`/${slug}`, 'monthly', converter.popular ? '0.9' : '0.8');
  }

  // Static pages
  addEntry('/bulk-converter', 'weekly', '0.8');
  addEntry('/about', 'monthly', '0.6');
  addEntry('/contact', 'monthly', '0.6');
  addEntry('/privacy-policy', 'monthly', '0.5');
  addEntry('/terms', 'monthly', '0.5');
  addEntry('/disclaimer', 'monthly', '0.5');

  return entries;
}

export function generateSitemapXml(lastmod = getTodayDateString()): { xml: string; totalUrls: number } {
  const entries = buildSitemapEntries(lastmod);

  const urlBlocks = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${entry.lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlBlocks}\n</urlset>\n`;

  return { xml, totalUrls: entries.length };
}

export function writeSitemapFile(rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')): {
  outputPath: string;
  totalUrls: number;
  converterCount: number;
  lastmod: string;
} {
  const lastmod = getTodayDateString();
  const { xml, totalUrls } = generateSitemapXml(lastmod);
  const outputPath = path.join(rootDir, 'public', 'sitemap.xml');

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, xml, 'utf8');

  return {
    outputPath,
    totalUrls,
    converterCount: CONVERTERS.length,
    lastmod,
  };
}

export function writeRobotsFile(rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')): string {
  const robotsPath = path.join(rootDir, 'public', 'robots.txt');
  const robotsTxt = `User-agent: *\nAllow: /\nSitemap: ${BASE_URL}/sitemap.xml\n`;
  fs.mkdirSync(path.dirname(robotsPath), { recursive: true });
  fs.writeFileSync(robotsPath, robotsTxt, 'utf8');
  return robotsPath;
}

export function generateLlmsTxt(): string {
  const popularSlugs = new Set([
    'kg-to-pounds',
    'pounds-to-kg',
    'inch-to-cm',
    'cm-to-inch',
    'miles-to-km',
    'km-to-miles',
    'celsius-to-fahrenheit',
    'fahrenheit-to-celsius',
    'marla-to-sqft',
    'sqft-to-marla',
    'kanal-to-marla',
    'tola-to-gram',
    'seer-to-kg',
    'maund-to-kg',
    'gaz-to-feet',
    'mb-to-gb',
  ]);

  const popularConverters = CONVERTERS.filter((c) => c.popular || popularSlugs.has(c.slug));

  const lines: string[] = [
    '# UnitSwift',
    '',
    `> UnitSwift (${BASE_URL}) is a free, fast, browser-based online unit converter offering ${CONVERTERS.length} dedicated calculators across weight, length, temperature, volume, speed, area, Pakistani local units, digital data, pressure, and time, plus Bulk CSV conversion with zero sign-up and zero tracking.`,
    '',
    '## Main Pages',
    '',
    `- [Home](${BASE_URL}/): Browse and search all ${CONVERTERS.length} unit converters on UnitSwift.`,
    `- [Bulk Unit Converter (CSV)](${BASE_URL}/bulk-converter): Upload CSV or paste multiple values to batch-convert units in your browser.`,
    `- [About UnitSwift](${BASE_URL}/about): Learn about UnitSwift, built by Naseeb with instant client-side math.`,
    `- [Contact UnitSwift](${BASE_URL}/contact): Report a conversion issue or request a new unit converter.`,
    `- [Privacy Policy](${BASE_URL}/privacy-policy): Plain-English privacy policy explaining browser-based calculations.`,
    `- [Terms of Service](${BASE_URL}/terms): Terms of service for using UnitSwift calculators.`,
    `- [Disclaimer](${BASE_URL}/disclaimer): Informational accuracy and regional unit variation disclaimer.`,
    '',
    '## Category Pages',
    '',
    ...CATEGORY_PAGES.map(
      (cat) => `- [${cat.name}](${BASE_URL}/${cat.slug}): ${cat.shortLabel}.`
    ),
    '',
    '## Popular Calculators',
    '',
    ...popularConverters.map(
      (c) => `- [${c.title}](${BASE_URL}/${c.slug}): Formula: ${c.formulaText}.`
    ),
  ];

  for (const category of CATEGORIES) {
    const items = CONVERTERS.filter((c) => c.category === category.id);
    if (items.length === 0) continue;
    lines.push('', `## ${category.name} Converters`, '');
    for (const c of items) {
      lines.push(`- [${c.title}](${BASE_URL}/${c.slug}): Formula: ${c.formulaText}.`);
    }
  }

  lines.push('');
  return lines.join('\n');
}

export function writeLlmsTxtFile(rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')): string {
  const content = generateLlmsTxt();
  const llmsPath = path.join(rootDir, 'public', 'llms.txt');
  fs.mkdirSync(path.dirname(llmsPath), { recursive: true });
  fs.writeFileSync(llmsPath, content, 'utf8');

  const wellKnownLlmsPath = path.join(rootDir, 'public', '.well-known', 'llms.txt');
  fs.mkdirSync(path.dirname(wellKnownLlmsPath), { recursive: true });
  fs.writeFileSync(wellKnownLlmsPath, content, 'utf8');
  return llmsPath;
}

const isDirectExecution =
  typeof process !== 'undefined' &&
  Array.isArray(process.argv) &&
  process.argv[1] &&
  path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));

if (isDirectExecution) {
  const result = writeSitemapFile();
  writeRobotsFile();
  writeLlmsTxtFile();
  console.log(
    `Generated sitemap.xml (${result.totalUrls} URLs: 1 home + ${CATEGORY_PAGES.length} category pages + ${result.converterCount} converters + 6 static pages, lastmod ${result.lastmod}), robots.txt, and llms.txt`
  );
}
