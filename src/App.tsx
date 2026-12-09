import { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ConverterPage } from './pages/ConverterPage';
import { BulkConverterPage, BULK_CONVERTER_FAQS } from './pages/BulkConverterPage';
import { AboutPage, ContactPage, PrivacyPolicyPage, TermsPage, DisclaimerPage } from './pages/InfoPages';
import { CATEGORIES, CONVERTERS, findConverterBySlug, getConverterSeoTitle, getConverterSeoDescription } from './data/converters';
import { findCategoryPageBySlug, getCategoryPageForConverter } from './data/categoryPages';
import { SITE_PAGES_SEO } from './data/siteSeo';
import type { RichConverterContent } from './data/richConverterContent';
import { updatePageSEO } from './utils/seo';

const SESSION_PATH_KEY = 'unitswift_active_path';

function normalizePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const withoutHash = rawPath.split('#')[0] || '/';
  const withoutQuery = withoutHash.split('?')[0] || '/';
  const cleaned = withoutQuery.replace(/\/+$/, '');
  if (!cleaned) return '/';
  const normalized = cleaned.startsWith('/') ? cleaned : `/${cleaned}`;
  if (normalized === '/privacy') return '/privacy-policy';
  return normalized;
}

function toBrowserPath(normalizedPath: string): string {
  return normalizedPath;
}

function isInsideIframe(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function getInitialSearchQuery(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    return (params.get('q') || '').trim();
  } catch {
    return '';
  }
}

function readInitialRichEntry(slug: string): RichConverterContent | undefined {
  if (typeof document === 'undefined') return undefined;
  try {
    const el = document.getElementById('initial-rich-content');
    if (!el || !el.textContent) return undefined;
    const parsed = JSON.parse(el.textContent) as { slug?: string; data?: RichConverterContent };
    if (parsed && parsed.slug === slug && parsed.data) {
      return parsed.data;
    }
  } catch {
    // Ignore parse error
  }
  return undefined;
}

function getInitialPath(): string {
  const urlPath = normalizePath(window.location.pathname);
  if (urlPath !== '/') {
    try {
      sessionStorage.setItem(SESSION_PATH_KEY, urlPath);
    } catch {
      // Ignore storage errors
    }
    return urlPath;
  }

  // Only restore sessionStorage path inside embedded preview iframes that reset to '/' on reload
  if (isInsideIframe()) {
    try {
      const savedPath = sessionStorage.getItem(SESSION_PATH_KEY);
      if (savedPath && savedPath !== '/') {
        const normalizedSaved = normalizePath(savedPath);
        if (
          findConverterBySlug(normalizedSaved.slice(1)) ||
          findCategoryPageBySlug(normalizedSaved.slice(1)) ||
          normalizedSaved === '/bulk-converter' ||
          normalizedSaved === '/about' ||
          normalizedSaved === '/contact' ||
          normalizedSaved === '/privacy-policy' ||
          normalizedSaved === '/terms' ||
          normalizedSaved === '/disclaimer'
        ) {
          return normalizedSaved;
        }
      }
    } catch {
      // Ignore storage errors
    }
  }

  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<string>(getInitialPath);
  const [initialSearchQuery] = useState<string>(getInitialSearchQuery);
  const [preservedInput, setPreservedInput] = useState<string | undefined>(undefined);
  const [richMap, setRichMap] = useState<Record<string, RichConverterContent> | null>(null);

  // Default to light mode for every visitor regardless of device settings, and remember manual toggle choice
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('unitswift_theme_mode') === 'dark';
    } catch {
      return false;
    }
  });

  // Apply .dark class to <html> and remember choice
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('unitswift_theme_mode', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isDark]);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  // Ensure initial history entry and URL match currentPath on mount, and listen to browser Back / Forward buttons
  useEffect(() => {
    const initialNormalized = normalizePath(currentPath);
    const initialBrowserPath = toBrowserPath(initialNormalized);
    try {
      sessionStorage.setItem(SESSION_PATH_KEY, initialNormalized);
      if (window.location.pathname !== initialBrowserPath || !window.history.state?.path) {
        const search = initialNormalized === '/' && window.location.search ? window.location.search : '';
        window.history.replaceState(
          { path: initialNormalized, scrollToId: window.history.state?.scrollToId },
          '',
          `${initialBrowserPath}${search}`
        );
      }
    } catch {
      // Ignore history/storage errors
    }
  }, []);

  useEffect(() => {
    const onPopState = (event: PopStateEvent) => {
      const statePath = typeof event.state?.path === 'string' ? event.state.path : window.location.pathname;
      const nextPath = normalizePath(statePath);
      try {
        sessionStorage.setItem(SESSION_PATH_KEY, nextPath);
      } catch {
        // Ignore storage errors
      }
      setPreservedInput(undefined);
      setCurrentPath(nextPath);

      const scrollToId = event.state?.scrollToId || (window.location.hash ? window.location.hash.slice(1) : undefined);
      if (scrollToId) {
        setTimeout(() => {
          const el = document.getElementById(scrollToId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    };

    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: string, options?: { preserveInput?: string; scrollToId?: string }) => {
      const hashFromTo = to.includes('#') ? to.split('#')[1] : undefined;
      const scrollTargetId = options?.scrollToId || hashFromTo;
      const targetPath = normalizePath(to);

      setPreservedInput(options?.preserveInput);

      try {
        sessionStorage.setItem(SESSION_PATH_KEY, targetPath);
      } catch {
        // Ignore storage errors
      }

      setCurrentPath((prevPath) => {
        const targetBrowserPath = toBrowserPath(targetPath);
        if (targetPath !== prevPath || window.location.pathname !== targetBrowserPath) {
          try {
            window.history.pushState(
              { path: targetPath, scrollToId: scrollTargetId },
              '',
              targetBrowserPath
            );
          } catch {
            // Ignore pushState errors
          }
        }
        return targetPath;
      });

      if (scrollTargetId) {
        setTimeout(() => {
          const el = document.getElementById(scrollTargetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 40);
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    []
  );

  // Resolve current route and update SEO title + meta description + FAQ schema
  const slug = currentPath.slice(1);
  const activeConverter = findConverterBySlug(slug);
  const activeCategoryPage = findCategoryPageBySlug(slug);

  useEffect(() => {
    if (!activeConverter || richMap) return;
    let cancelled = false;
    import('./data/richConverterContent')
      .then((mod) => {
        if (!cancelled) {
          setRichMap(mod.RICH_CONVERTER_CONTENT);
        }
      })
      .catch(() => {
        // Ignore chunk fetch error
      });
    return () => {
      cancelled = true;
    };
  }, [activeConverter, richMap]);

  useEffect(() => {
    if (currentPath === '/') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/'].title,
        description: SITE_PAGES_SEO['/'].description,
        path: '/',
      });
    } else if (activeCategoryPage) {
      updatePageSEO({
        title: activeCategoryPage.seoTitle,
        description: activeCategoryPage.seoDescription,
        path: `/${activeCategoryPage.slug}`,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: activeCategoryPage.heading, path: `/${activeCategoryPage.slug}` },
        ],
        faqs: activeCategoryPage.faqs,
      });
    } else if (activeConverter) {
      const richContent = richMap?.[activeConverter.slug] || readInitialRichEntry(activeConverter.slug);
      const categoryObj = CATEGORIES.find((c) => c.id === activeConverter.category);
      const categoryPage = getCategoryPageForConverter(activeConverter);
      updatePageSEO({
        title: getConverterSeoTitle(activeConverter),
        description: getConverterSeoDescription(activeConverter),
        path: `/${activeConverter.slug}`,
        breadcrumbs: [
          { name: 'Home', path: '/' },
          categoryPage
            ? { name: categoryPage.name, path: `/${categoryPage.slug}` }
            : { name: categoryObj?.name || activeConverter.category, path: `/#category-${activeConverter.category}` },
          { name: activeConverter.shortTitle, path: `/${activeConverter.slug}` },
        ],
        faqs: richContent?.faqs,
      });
    } else if (currentPath === '/bulk-converter') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/bulk-converter'].title,
        description: SITE_PAGES_SEO['/bulk-converter'].description,
        path: '/bulk-converter',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Bulk Convert (CSV)', path: '/bulk-converter' },
        ],
        faqs: BULK_CONVERTER_FAQS,
      });
    } else if (currentPath === '/about') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/about'].title,
        description: SITE_PAGES_SEO['/about'].description,
        path: '/about',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'About', path: '/about' },
        ],
      });
    } else if (currentPath === '/contact') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/contact'].title,
        description: SITE_PAGES_SEO['/contact'].description,
        path: '/contact',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Contact', path: '/contact' },
        ],
      });
    } else if (currentPath === '/privacy-policy') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/privacy-policy'].title,
        description: SITE_PAGES_SEO['/privacy-policy'].description,
        path: '/privacy-policy',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Privacy Policy', path: '/privacy-policy' },
        ],
      });
    } else if (currentPath === '/terms') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/terms'].title,
        description: SITE_PAGES_SEO['/terms'].description,
        path: '/terms',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Terms of Service', path: '/terms' },
        ],
      });
    } else if (currentPath === '/disclaimer') {
      updatePageSEO({
        title: SITE_PAGES_SEO['/disclaimer'].title,
        description: SITE_PAGES_SEO['/disclaimer'].description,
        path: '/disclaimer',
        breadcrumbs: [
          { name: 'Home', path: '/' },
          { name: 'Disclaimer', path: '/disclaimer' },
        ],
      });
    } else {
      updatePageSEO({
        title: 'Page Not Found – UnitSwift',
        description: `Explore all ${CONVERTERS.length} free unit converters on UnitSwift.`,
        path: currentPath,
        noindex: true,
      });
    }
  }, [currentPath, activeConverter, activeCategoryPage, richMap]);

  return (
    <Layout
      currentPath={currentPath}
      navigate={navigate}
      isDark={isDark}
      onToggleTheme={handleToggleTheme}
    >
      {currentPath === '/' ? (
        <HomePage navigate={navigate} initialSearchQuery={initialSearchQuery} />
      ) : activeCategoryPage ? (
        <CategoryPage categoryPage={activeCategoryPage} navigate={navigate} />
      ) : activeConverter ? (
        <ConverterPage
          converter={activeConverter}
          initialInput={preservedInput}
          initialRichContent={richMap?.[activeConverter.slug]}
          navigate={navigate}
        />
      ) : currentPath === '/bulk-converter' ? (
        <BulkConverterPage navigate={navigate} />
      ) : currentPath === '/about' ? (
        <AboutPage navigate={navigate} />
      ) : currentPath === '/contact' ? (
        <ContactPage navigate={navigate} />
      ) : currentPath === '/privacy-policy' ? (
        <PrivacyPolicyPage navigate={navigate} />
      ) : currentPath === '/terms' ? (
        <TermsPage navigate={navigate} />
      ) : currentPath === '/disclaimer' ? (
        <DisclaimerPage navigate={navigate} />
      ) : (
        <div className="max-w-[760px] mx-auto px-4 sm:px-6 py-20 text-center space-y-4">
          <p className="text-xs font-mono-tabular font-semibold text-[#1F2A44]/60 dark:text-[#F2C94C]">
            404 · Converter Not Found
          </p>
          <h1 className="text-3xl font-bold text-[#1F2A44] dark:text-white">
            We couldn&rsquo;t find that unit page
          </h1>
          <p className="text-sm text-[#1F2A44]/70 dark:text-slate-300 max-w-md mx-auto">
            The URL <code className="font-mono-tabular">{currentPath}</code> doesn&rsquo;t match one of our {CONVERTERS.length} unit converters.
          </p>
          <div className="pt-2">
            <a
              href="/"
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                navigate('/');
              }}
              className="inline-block px-5 py-2.5 text-sm font-bold rounded-xl bg-[#F2C94C] text-[#1F2A44] hover:brightness-95 transition-all cursor-pointer"
            >
              Browse All {CONVERTERS.length} Converters
            </a>
          </div>
        </div>
      )}
    </Layout>
  );
}
