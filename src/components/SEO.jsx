import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { articles } from 'virtual:article-summaries';
import { productMeta } from '../data/productMeta';
import { productCategoryMeta } from '../data/productCategoryMeta';
import { commercialLandingPages } from '../data/commercialLandingPages';
import { industrySolutions } from '../data/industrySolutions';
import { canonicalPath } from '../lib/canonicalPath';

export const SITE = 'https://wincomehair.com';
export const SITE_NAME = 'WINCOME Hair Accessories';
export const OG_IMAGE = `${SITE}/logo-512.png`;
export const OG_IMAGE_ALT = 'WINCOME gold W logo on a navy background';
export const ORGANIZATION_ID = SITE + '/#organization';
export const WEBSITE_ID = SITE + '/#website';
export const SEO_DESCRIPTION_MIN = 105;
export const SEO_DESCRIPTION_MAX = 165;
export const ORGANIZATION_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: 'WINCOME',
  url: SITE,
  logo: `${SITE}/logo-192.png`,
  description: 'Custom hair accessories manufacturer and OEM/ODM supplier for brands, wholesalers, retailers and importers.',
  email: 'info@wincomehair.com',
  telephone: '+86-156-5801-3186',
  areaServed: 'Worldwide',
  sameAs: [
    'https://www.linkedin.com/company/wincome-hair-accessories/',
    'https://www.facebook.com/61596749049723/',
    'https://www.pinterest.com/541418372wl/',
    'https://www.trustpilot.com/review/wincomehair.com',
    'https://www.crunchbase.com/organization/wincome-hair-accessories',
    'https://www.brownbook.net/business/56193163/wincome-hair-accessories',
  ],
  knowsAbout: [
    'Custom hair accessories manufacturing',
    'Private-label hair accessories',
    'Hair claw clips',
    'Headbands',
    'Scrunchies',
    'Hair bows',
    'Hair clips and barrettes',
  ],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Hangzhou',
    addressRegion: 'Zhejiang',
    addressCountry: 'CN',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+86-156-5801-3186',
    email: 'info@wincomehair.com',
    contactType: 'sales',
    availableLanguage: ['English', 'Chinese'],
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Custom Hair Accessories Manufacturing',
    itemListElement: [
      { '@type': 'OfferCatalog', name: 'Hair Claw Clips', url: `${SITE}/products/category/hair-claw-clips` },
      { '@type': 'OfferCatalog', name: 'Headbands', url: `${SITE}/products/category/headbands` },
      { '@type': 'OfferCatalog', name: 'Scrunchies', url: `${SITE}/products/category/scrunchies` },
      { '@type': 'OfferCatalog', name: 'Hair Bows', url: `${SITE}/products/category/hair-bows` },
      { '@type': 'OfferCatalog', name: 'Hair Clips and Barrettes', url: `${SITE}/products/category/hair-clips-barrettes` },
    ],
  },
  subjectOf: {
    '@type': 'ProfilePage',
    '@id': `${SITE}/manufacturer-profile#webpage`,
    url: `${SITE}/manufacturer-profile`,
  },
};

export const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: SITE,
  publisher: { '@id': ORGANIZATION_ID },
  inLanguage: 'en',
};

const pageMeta = {
  '/': {
    title: commercialLandingPages.home.seoTitle,
    description: commercialLandingPages.home.metaDescription,
  },
  '/products': {
    title: 'Wholesale Hair Accessories Catalog: 40 Styles & OEM | WINCOME',
    description: 'Browse 40 wholesale styles. Selected stock claw clips start at 500 per style per color. Custom OEM MOQ: 1,000–2,000 pcs. Physical sampling: about 15 days.',
  },
  '/customization': {
    title: 'OEM/ODM Private Label Hair Accessories & Custom Packaging | WINCOME',
    description: 'Develop custom logo hair accessories, backing cards and private-label collections. Clear category MOQs (1,000–2,000 pcs), ~15-day sampling, and direct export quotes.',
  },
  '/sourcing': {
    title: 'Hair Accessories MOQ, Samples & Production | WINCOME',
    description: 'Plan custom hair accessories with clear MOQ and sampling of about 15 days. Confirm bulk timing separately; review payment, QC and shipping.',
  },
  '/about': {
    title: 'About Our Hair Accessories Manufacturing | WINCOME',
    description: 'Learn how WINCOME develops OEM/ODM hair accessories for brands and wholesalers. Review product categories, customization and the sample process.',
  },
  '/manufacturer-profile': {
    title: 'Hair Accessories Manufacturer Profile | WINCOME',
    description: 'Review WINCOME buyer fit, product categories, MOQ, sampling, production, customization, quality documentation and direct contact details.',
  },
  '/contact': {
    title: 'Request a Wholesale Hair Accessories Quote | WINCOME',
    description: 'Request factory-direct wholesale pricing, MOQ confirmation and sample terms for custom hair clips, claw clips, scrunchies, headbands and bows from WINCOME.',
  },
  '/faq': {
    title: 'Custom Hair Accessories Manufacturing FAQ | WINCOME',
    description: 'Answers on custom hair accessories MOQ, lead times, OEM/ODM, materials, shipping, payment, sampling and factory quality control at WINCOME.',
  },
  '/quality': {
    title: 'Hair Accessories Quality Control | WINCOME',
    description: 'Review WINCOME hair accessories quality control: incoming material checks, sample-matched production checks, pre-shipment inspection and market testing.',
  },
  '/cases': {
    title: 'Hair Accessories Case Studies | WINCOME',
    description: 'Explore example custom hair accessory programs — acetate claw clips, scrunchies, headbands and bows — covering specs, sampling, branding and packaging.',
  },
  '/blog': {
    title: 'Hair Accessories Blog — Sourcing Guides | WINCOME',
    description: 'Expert hair accessories guides covering fit, materials, product selection, sourcing and private-label development for buyers, brands and consumers.',
  },
  '/privacy': {
    title: 'Privacy Policy | WINCOME',
    description: 'Learn how WINCOME collects, uses, stores and protects personal data from quote requests, website analytics, cookies and direct contact.',
  },
  '/terms': {
    title: 'Terms of Service | WINCOME',
    description: 'Review WINCOME terms for website use, custom product quotes, samples, tooling, orders, intellectual property, quality claims and liability.',
  },
};

function truncate(text, max = SEO_DESCRIPTION_MAX) {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= max) return normalized;
  const cut = normalized.slice(0, max - 1);
  // Prefer breaking at a sentence boundary; fall back to word boundary.
  const sentenceEnd = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '), cut.lastIndexOf('! '), cut.lastIndexOf(': '));
  const usefulSentenceEnd = Math.min(SEO_DESCRIPTION_MIN, Math.floor(max * 0.75));
  const breakAt = sentenceEnd >= usefulSentenceEnd ? sentenceEnd + 1 : cut.lastIndexOf(' ');
  return cut.slice(0, breakAt > 40 ? breakAt : cut.length) + '…';
}

function buildArticleDescription(article) {
  const summary = article.metaDescription.replace(/\s+/g, ' ').trim();
  const enriched = summary.length < SEO_DESCRIPTION_MIN
    ? `${summary} Practical sourcing guidance for hair accessories brands, importers and private-label buyers.`
    : summary;
  return truncate(enriched);
}

const BRAND_SUFFIX = /\s*(?:\||—|-)\s*WINCOME(?: Hair(?: Accessories)?)?$/i;

export function getSeoMeta(pathname) {
  pathname = canonicalPath(pathname);
  let meta = Object.prototype.hasOwnProperty.call(pageMeta, pathname) ? pageMeta[pathname] : undefined;

  if (!meta && /^\/solutions\/[a-z0-9-]+$/.test(pathname)) {
    const slug = pathname.slice('/solutions/'.length);
    if (!Object.prototype.hasOwnProperty.call(industrySolutions, slug)) return undefined;
    const solution = industrySolutions[slug];
    return {
      title: solution.seoTitle,
      description: solution.description,
      image: `${SITE}${solution.image}`,
      imageAlt: solution.imageAlt,
    };
  }

  // Dynamic meta for blog article pages
  if (!meta && /^\/blog\/[^/]+$/.test(pathname)) {
    const slug = pathname.split('/')[2];
    const article = articles.find(a => a.slug === slug);
    if (article) {
      meta = {
        title: `${(article.seoTitle || article.title).replace(BRAND_SUFFIX, '')} | WINCOME`,
        description: buildArticleDescription(article),
        image: `${SITE}${article.image}`,
        imageAlt: article.imageAlt,
        type: 'article',
        publishedTime: article.date,
        modifiedTime: article.updatedDate || article.date,
        section: article.category,
      };
    }
  }

  // Dynamic meta for product detail pages — unique title/description per product
  if (!meta && /^\/products\/(?:category\/)?[^/]+$/.test(pathname)) {
    const [, , segment, categorySlug] = pathname.split('/');
    if (segment === 'category') {
      const category = Object.prototype.hasOwnProperty.call(productCategoryMeta, categorySlug) ? productCategoryMeta[categorySlug] : undefined;
      if (category) {
        meta = {
          title: category.seoTitle,
          description: category.description,
          ...(category.image ? { image: `${SITE}${category.image}` } : {}),
          imageAlt: category.imageAlt,
        };
      }
      return meta;
    }
    const id = segment;
    const pm = Object.prototype.hasOwnProperty.call(productMeta, id) ? productMeta[id] : undefined;
    if (pm) {
      meta = {
        title: pm.seoTitle || `Custom ${pm.name} Manufacturer | WINCOME`,
        description: pm.seoDescription,
        ...(pm.image ? { image: `${SITE}${pm.image}` } : {}),
        imageAlt: pm.imageAlt,
      };
    }
  }

  return meta;
}

export default function SEO() {
  const location = useLocation();
  const pathname = canonicalPath(location.pathname);
  const meta = getSeoMeta(pathname);

  function setMeta(name, content, isProperty = false) {
    const attr = isProperty ? 'property' : 'name';
    let tag = document.querySelector(`meta[${attr}="${name}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attr, name);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', content);
  }

  function upsertScript(id, json) {
    let el = document.getElementById(id);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = id;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(json);
  }

  function clearScript(id) {
    const el = document.getElementById(id);
    if (el) el.remove();
  }

  useEffect(() => {
    if (!meta) {
      document.title = 'Page Not Found | WINCOME';
      setMeta('robots', 'noindex');
      document.querySelector('link[rel="canonical"]')?.remove();
      for (const name of ['og:title', 'og:description', 'og:url', 'og:image', 'og:image:alt', 'og:type', 'article:published_time', 'article:modified_time', 'article:section']) {
        document.querySelector(`meta[property="${name}"]`)?.remove();
      }
      for (const name of ['description', 'twitter:title', 'twitter:description', 'twitter:image', 'twitter:image:alt']) {
        document.querySelector(`meta[name="${name}"]`)?.remove();
      }
      for (const id of ['org-jsonld', 'website-jsonld', 'product-jsonld']) clearScript(id);
      return;
    }

    document.title = meta.title;
    setMeta('robots', 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1');
    setMeta('description', meta.description);

    const url = `${SITE}${pathname}`;
    const image = meta.image || OG_IMAGE;
    const imageAlt = meta.image ? meta.imageAlt : OG_IMAGE_ALT;

    // Open Graph
    setMeta('og:title', meta.title, true);
    setMeta('og:description', meta.description, true);
    setMeta('og:url', url, true);
    setMeta('og:image', image, true);
    setMeta('og:type', meta.type || 'website', true);
    setMeta('og:site_name', SITE_NAME, true);

    if (meta.type === 'article') {
      setMeta('article:published_time', meta.publishedTime, true);
      setMeta('article:modified_time', meta.modifiedTime, true);
      setMeta('article:section', meta.section, true);
    } else {
      ['article:published_time', 'article:modified_time', 'article:section'].forEach(name => {
        document.querySelector(`meta[property="${name}"]`)?.remove();
      });
    }

    // Twitter Card
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', meta.title);
    setMeta('twitter:description', meta.description);
    setMeta('twitter:image', image);

    if (imageAlt) {
      setMeta('og:image:alt', imageAlt, true);
      setMeta('twitter:image:alt', imageAlt);
    } else {
      document.querySelector('meta[property="og:image:alt"]')?.remove();
      document.querySelector('meta[name="twitter:image:alt"]')?.remove();
    }

    // Canonical
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Structured data
    if (pathname === '/') {
      upsertScript('org-jsonld', ORGANIZATION_SCHEMA);
      upsertScript('website-jsonld', WEBSITE_SCHEMA);
    } else {
      clearScript('org-jsonld');
      clearScript('website-jsonld');
    }

    // Quote-only B2B products have no public price or verified reviews.
    // Do not emit Product rich-result JSON-LD until one of those is visible
    // on the page; an Offer without a numeric price is invalid for Google.
    clearScript('product-jsonld');
  }, [meta, pathname]);

  return null;
}
