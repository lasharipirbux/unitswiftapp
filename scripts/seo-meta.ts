import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToString } from 'react-dom/server';
import { CATEGORIES, CONVERTERS, findConverterBySlug, getConverterSeoTitle, getConverterSeoDescription } from '../src/data/converters';
import { CATEGORY_PAGES, findCategoryPageBySlug, getCategoryPageForConverter } from '../src/data/categoryPages';
import { SITE_PAGES_SEO } from '../src/data/siteSeo';
import { RICH_CONVERTER_CONTENT } from '../src/data/richConverterContent';
import { Layout } from '../src/components/Layout';
import { HomePage } from '../src/pages/HomePage';
import { CategoryPage } from '../src/pages/CategoryPage';
import { ConverterPage } from '../src/pages/ConverterPage';
import { BulkConverterPage, BULK_CONVERTER_FAQS } from '../src/pages/BulkConverterPage';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  TermsPage,
  DisclaimerPage,
} from '../src/pages/InfoPages';

export const BASE_URL = 'https://unitswift.org';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;
export const DEFAULT_OG_IMAGE_ALT = 'UnitSwift - Free Unit Converters';

interface RouteMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  noindex?: boolean;
  breadcrumbs?: { name: string; path: string }[];
  faqs?: { question: string; answer: string }[];
}

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function safeJsonLd(obj: unknown): string {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

export function normalizeRoutePath(rawUrl: string): string {
  const withoutHash = rawUrl.split('#')[0] || '/';
  const withoutQuery = withoutHash.split('?')[0] || '/';
  const cleaned = withoutQuery.replace(/\/+$/, '');
  if (!cleaned) return '/';
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (normalized === '/privacy') return '/privacy-policy';
  return normalized;
}

export function resolveRouteMeta(rawPath: string): RouteMeta {
  const currentPath = normalizeRoutePath(rawPath);

  if (currentPath === '/') {
    return {
      title: SITE_PAGES_SEO['/'].title,
      description: SITE_PAGES_SEO['/'].description,
      canonicalUrl: `${BASE_URL}/`,
    };
  }

  const slug = currentPath.slice(1);
  const categoryPage = findCategoryPageBySlug(slug);
  if (categoryPage) {
    return {
      title: categoryPage.seoTitle,
      description: categoryPage.seoDescription,
      canonicalUrl: `${BASE_URL}/${categoryPage.slug}`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: categoryPage.heading, path: `/${categoryPage.slug}` },
      ],
      faqs: categoryPage.faqs,
    };
  }

  const converter = findConverterBySlug(slug);
  if (converter) {
    const rich = RICH_CONVERTER_CONTENT[converter.slug];
    const categoryObj = CATEGORIES.find((c) => c.id === converter.category);
    const parentCategoryPage = getCategoryPageForConverter(converter);
    return {
      title: getConverterSeoTitle(converter),
      description: getConverterSeoDescription(converter),
      canonicalUrl: `${BASE_URL}/${converter.slug}`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        parentCategoryPage
          ? { name: parentCategoryPage.name, path: `/${parentCategoryPage.slug}` }
          : { name: categoryObj?.name || converter.category, path: `/#category-${converter.category}` },
        { name: converter.shortTitle, path: `/${converter.slug}` },
      ],
      faqs: rich?.faqs,
    };
  }

  if (currentPath === '/bulk-converter') {
    return {
      title: SITE_PAGES_SEO['/bulk-converter'].title,
      description: SITE_PAGES_SEO['/bulk-converter'].description,
      canonicalUrl: `${BASE_URL}/bulk-converter`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Bulk Convert (CSV)', path: '/bulk-converter' },
      ],
      faqs: BULK_CONVERTER_FAQS,
    };
  }

  if (currentPath === '/about') {
    return {
      title: SITE_PAGES_SEO['/about'].title,
      description: SITE_PAGES_SEO['/about'].description,
      canonicalUrl: `${BASE_URL}/about`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ],
    };
  }

  if (currentPath === '/contact') {
    return {
      title: SITE_PAGES_SEO['/contact'].title,
      description: SITE_PAGES_SEO['/contact'].description,
      canonicalUrl: `${BASE_URL}/contact`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ],
    };
  }

  if (currentPath === '/privacy-policy') {
    return {
      title: SITE_PAGES_SEO['/privacy-policy'].title,
      description: SITE_PAGES_SEO['/privacy-policy'].description,
      canonicalUrl: `${BASE_URL}/privacy-policy`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Privacy Policy', path: '/privacy-policy' },
      ],
    };
  }

  if (currentPath === '/terms') {
    return {
      title: SITE_PAGES_SEO['/terms'].title,
      description: SITE_PAGES_SEO['/terms'].description,
      canonicalUrl: `${BASE_URL}/terms`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Terms of Service', path: '/terms' },
      ],
    };
  }

  if (currentPath === '/disclaimer') {
    return {
      title: SITE_PAGES_SEO['/disclaimer'].title,
      description: SITE_PAGES_SEO['/disclaimer'].description,
      canonicalUrl: `${BASE_URL}/disclaimer`,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Disclaimer', path: '/disclaimer' },
      ],
    };
  }

  return {
    title: 'Page Not Found – UnitSwift',
    description: `Explore all ${CONVERTERS.length} free unit converters on UnitSwift.`,
    canonicalUrl: `${BASE_URL}${currentPath}`,
    noindex: true,
  };
}

export function renderRouteBodyHtml(rawPath: string): string {
  const currentPath = normalizeRoutePath(rawPath);
  const noopNavigate = () => {};
  const noopToggleTheme = () => {};

  const slug = currentPath.slice(1);
  const activeCategoryPage = findCategoryPageBySlug(slug);
  const activeConverter = findConverterBySlug(slug);

  let pageNode: React.ReactNode;
  if (currentPath === '/') {
    pageNode = React.createElement(HomePage, { navigate: noopNavigate });
  } else if (activeCategoryPage) {
    pageNode = React.createElement(CategoryPage, {
      categoryPage: activeCategoryPage,
      navigate: noopNavigate,
    });
  } else if (activeConverter) {
    pageNode = React.createElement(ConverterPage, {
      converter: activeConverter,
      initialRichContent: RICH_CONVERTER_CONTENT[activeConverter.slug],
      navigate: noopNavigate,
    });
  } else if (currentPath === '/bulk-converter') {
    pageNode = React.createElement(BulkConverterPage, { navigate: noopNavigate });
  } else if (currentPath === '/about') {
    pageNode = React.createElement(AboutPage, { navigate: noopNavigate });
  } else if (currentPath === '/contact') {
    pageNode = React.createElement(ContactPage, { navigate: noopNavigate });
  } else if (currentPath === '/privacy-policy') {
    pageNode = React.createElement(PrivacyPolicyPage, { navigate: noopNavigate });
  } else if (currentPath === '/terms') {
    pageNode = React.createElement(TermsPage, { navigate: noopNavigate });
  } else if (currentPath === '/disclaimer') {
    pageNode = React.createElement(DisclaimerPage, { navigate: noopNavigate });
  } else {
    pageNode = React.createElement(HomePage, { navigate: noopNavigate });
  }

  return renderToString(
    React.createElement(Layout, {
      currentPath,
      navigate: noopNavigate,
      isDark: false,
      onToggleTheme: noopToggleTheme,
      children: pageNode,
    })
  );
}

export function injectRouteMeta(html: string, rawPath: string, includePrerenderedBody = false): string {
  const meta = resolveRouteMeta(rawPath);
  const titleAttr = escapeHtmlAttr(meta.title);
  const titleText = escapeHtmlText(meta.title);
  const descAttr = escapeHtmlAttr(meta.description);
  const canonicalAttr = escapeHtmlAttr(meta.canonicalUrl);
  const robotsContent = meta.noindex ? 'noindex, nofollow' : 'index, follow';

  let out = html;

  out = out.replace(/<title>[\s\S]*?<\/title>/, `<title>${titleText}</title>`);
  out = out.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="${robotsContent}" />`
  );
  const canonicalTag = `<link rel="canonical" href="${canonicalAttr}" />`;
  if (/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i.test(out)) {
    out = out.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i, canonicalTag);
  } else if (/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i.test(out)) {
    out = out.replace(
      /(<meta\s+name="robots"\s+content="[^"]*"\s*\/?>)/i,
      `$1\n    ${canonicalTag}`
    );
  } else {
    out = out.replace('</head>', `    ${canonicalTag}\n  </head>`);
  }
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${descAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${titleAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${descAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${canonicalAttr}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:width" content="1200" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:height" content="630" />`
  );
  out = out.replace(
    /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${DEFAULT_OG_IMAGE_ALT}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${titleAttr}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${descAttr}" />`
  );
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`
  );

  const webAppSchema = safeJsonLd({
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: meta.title,
    url: meta.canonicalUrl,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'All',
    description: meta.description,
    author: {
      '@type': 'Person',
      name: 'Naseeb',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  });

  out = out.replace(
    /<script\s+id="schema-jsonld"\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script id="schema-jsonld" type="application/ld+json">${webAppSchema}</script>`
  );

  // Remove any previously injected breadcrumb/faq scripts before re-injecting
  out = out.replace(/<script\s+id="breadcrumb-schema-jsonld"[^>]*>[\s\S]*?<\/script>\s*/g, '');
  out = out.replace(/<script\s+id="faq-schema-jsonld"[^>]*>[\s\S]*?<\/script>\s*/g, '');

  const extraScripts: string[] = [];

  if (meta.breadcrumbs && meta.breadcrumbs.length > 0) {
    const breadcrumbSchema = safeJsonLd({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: meta.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item:
          crumb.path === '/'
            ? `${BASE_URL}/`
            : crumb.path.startsWith('/#')
              ? `${BASE_URL}${crumb.path}`
              : `${BASE_URL}/${crumb.path.replace(/^\/+|\/+$/g, '')}`,
      })),
    });
    extraScripts.push(
      `    <script id="breadcrumb-schema-jsonld" type="application/ld+json">${breadcrumbSchema}</script>`
    );
  }

  if (meta.faqs && meta.faqs.length > 0) {
    const faqSchema = safeJsonLd({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: meta.faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
    extraScripts.push(
      `    <script id="faq-schema-jsonld" type="application/ld+json">${faqSchema}</script>`
    );
  }

  if (extraScripts.length > 0) {
    out = out.replace('</head>', `${extraScripts.join('\n')}\n  </head>`);
  }

  out = out.replace(/<script\s+id="initial-rich-content"[^>]*>[\s\S]*?<\/script>\s*/g, '');

  if (includePrerenderedBody) {
    const slug = normalizeRoutePath(rawPath).slice(1);
    const activeConverter = slug ? findConverterBySlug(slug) : undefined;
    if (activeConverter && RICH_CONVERTER_CONTENT[activeConverter.slug]) {
      const payload = safeJsonLd({
        slug: activeConverter.slug,
        data: RICH_CONVERTER_CONTENT[activeConverter.slug],
      });
      out = out.replace(
        '</head>',
        `    <script id="initial-rich-content" type="application/json">${payload}</script>\n  </head>`
      );
    }

    const renderedHtml = renderRouteBodyHtml(rawPath);
    out = out.replace('<div id="root"></div>', () => `<div id="root">${renderedHtml}</div>`);
  }

  return out;
}

export function prerenderAllRouteHtml(distDir: string): number {
  const baseHtmlPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(baseHtmlPath)) return 0;

  const baseHtml = fs.readFileSync(baseHtmlPath, 'utf8');

  // Pre-render root dist/index.html with full React HTML + canonical & metadata
  fs.writeFileSync(baseHtmlPath, injectRouteMeta(baseHtml, '/', true), 'utf8');

  const routePaths = [
    ...CATEGORY_PAGES.map((c) => `/${c.slug}`),
    ...CONVERTERS.map((c) => `/${c.slug}`),
    '/bulk-converter',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms',
    '/disclaimer',
  ];

  for (const routePath of routePaths) {
    const slug = routePath.slice(1);
    const routeHtmlPath = path.join(distDir, `${slug}.html`);
    fs.writeFileSync(
      routeHtmlPath,
      injectRouteMeta(baseHtml, routePath, true),
      'utf8'
    );

    const legacyDir = path.join(distDir, slug);
    if (fs.existsSync(legacyDir) && fs.statSync(legacyDir).isDirectory()) {
      fs.rmSync(legacyDir, { recursive: true, force: true });
    }
  }

  return routePaths.length;
}

