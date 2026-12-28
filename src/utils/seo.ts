export const BASE_URL = 'https://unitswift.org';
export const DEFAULT_OG_IMAGE = `${BASE_URL}/og-image.png`;
export const DEFAULT_OG_IMAGE_ALT = 'UnitSwift - Free Unit Converters';

export interface PageSEO {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  breadcrumbs?: {
    name: string;
    path: string;
  }[];
  faqs?: {
    question: string;
    answer: string;
  }[];
}

export function updatePageSEO({ title, description, path, noindex, breadcrumbs, faqs }: PageSEO) {
  document.title = title;

  const setMeta = (selector: string, attrName: 'name' | 'property', attrValue: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrValue);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  const cleaned = path.replace(/^\/+|\/+$/g, '');
  const canonicalUrl = cleaned === '' ? `${BASE_URL}/` : `${BASE_URL}/${cleaned}`;

  setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');
  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  if (noindex) {
    document.querySelector('meta[property="og:url"]')?.remove();
  } else {
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  }
  setMeta('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
  setMeta('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
  setMeta('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
  setMeta('meta[property="og:image:alt"]', 'property', 'og:image:alt', DEFAULT_OG_IMAGE_ALT);
  setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'UnitSwift');
  setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);

  const canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (noindex) {
    canonicalLink?.remove();
  } else if (canonicalLink) {
    canonicalLink.setAttribute('href', canonicalUrl);
  } else {
    const newCanonical = document.createElement('link');
    newCanonical.setAttribute('rel', 'canonical');
    newCanonical.setAttribute('href', canonicalUrl);
    document.head.appendChild(newCanonical);
  }

  const schemaScript = document.getElementById('schema-jsonld');
  if (schemaScript) {
    if (noindex) {
      schemaScript.textContent = '';
    } else {
      schemaScript.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: title,
        url: canonicalUrl,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'All',
        description,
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
    }
  }

  let breadcrumbScript = document.getElementById('breadcrumb-schema-jsonld') as HTMLScriptElement | null;
  if (breadcrumbs && breadcrumbs.length > 0) {
    if (!breadcrumbScript) {
      breadcrumbScript = document.createElement('script');
      breadcrumbScript.id = 'breadcrumb-schema-jsonld';
      breadcrumbScript.type = 'application/ld+json';
      document.head.appendChild(breadcrumbScript);
    }
    breadcrumbScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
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
  } else if (breadcrumbScript) {
    breadcrumbScript.remove();
  }

  let faqScript = document.getElementById('faq-schema-jsonld') as HTMLScriptElement | null;
  if (faqs && faqs.length > 0) {
    if (!faqScript) {
      faqScript = document.createElement('script');
      faqScript.id = 'faq-schema-jsonld';
      faqScript.type = 'application/ld+json';
      document.head.appendChild(faqScript);
    }
    faqScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  } else if (faqScript) {
    faqScript.remove();
  }
}


