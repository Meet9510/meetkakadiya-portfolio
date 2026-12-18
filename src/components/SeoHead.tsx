import React, { useEffect } from 'react';
import { PROFILE } from '../data/portfolioData';

export const SITE_URL = PROFILE.siteUrl.replace(/\/+$/, '');

export interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article' | 'profile';
  image?: string;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function buildPersonSchema() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PROFILE.name,
    givenName: PROFILE.firstName,
    familyName: PROFILE.lastName,
    alternateName: [PROFILE.fullName, 'Meet9510'],
    url: `${SITE_URL}/`,
    email: PROFILE.email,
    image: `${SITE_URL}/images/meet-about-portrait.jpg`,
    jobTitle: 'Systems & Machine Learning Engineer',
    description:
      'Systems & Machine Learning Engineer specializing in production LightGBM pipelines, OR-Tools CP-SAT constraint optimization, distributed coordination, and WebGL2 3D SDK architecture.',
    knowsAbout: [
      'Systems Design',
      'Machine Learning Engineering',
      'LightGBM & SHAP Explainability',
      'Out-of-Core Entity Resolution',
      'Google OR-Tools CP-SAT',
      'Distributed Systems & Lease Locks',
      'WebGL2 & Three.js Shaders',
      '3D Jewelry Configurator SDK',
      'BVH Raycasting',
      'FastAPI & TypeScript',
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Surat',
      addressRegion: 'Gujarat',
      addressCountry: 'IN',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PROFILE.university,
    },
    sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.studioUrl],
  };
}

export function buildWebsiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: `${PROFILE.name} — Systems & Machine Learning Engineering Portfolio`,
    publisher: { '@id': `${SITE_URL}/#person` },
    inLanguage: 'en',
  };
}

export const SeoHead: React.FC<SeoHeadProps> = ({
  title,
  description,
  path,
  type = 'website',
  image = '/images/aurum-studio-v2-ui.png',
  keywords = [],
  publishedTime,
  modifiedTime,
  jsonLd,
}) => {
  const normalizedPath = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  const canonicalUrl = `${SITE_URL}${normalizedPath || '/'}`;
  const imageUrl = image.startsWith('http') ? image : `${SITE_URL}${image.startsWith('/') ? '' : '/'}${image}`;

  useEffect(() => {
    document.title = title;
    upsertCanonical(canonicalUrl);

    upsertMeta('name', 'author', PROFILE.fullName);
    upsertMeta('name', 'description', description);
    upsertMeta(
      'name',
      'robots',
      'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    );
    if (keywords.length > 0) {
      upsertMeta('name', 'keywords', keywords.join(', '));
    }

    upsertMeta('property', 'og:site_name', `${PROFILE.name} — Engineering Portfolio`);
    upsertMeta('property', 'og:locale', 'en_US');
    upsertMeta('property', 'og:type', type);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', imageUrl);

    if (publishedTime) upsertMeta('property', 'article:published_time', publishedTime);
    if (modifiedTime) upsertMeta('property', 'article:modified_time', modifiedTime);

    const scriptId = 'seo-jsonld-dynamic';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (jsonLd) {
      if (!script) {
        script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        document.head.appendChild(script);
      }
      const graphPayload = Array.isArray(jsonLd)
        ? { '@context': 'https://schema.org', '@graph': jsonLd }
        : { '@context': 'https://schema.org', ...jsonLd };
      script.textContent = JSON.stringify(graphPayload);
    } else if (script) {
      script.remove();
    }
  }, [title, description, canonicalUrl, type, imageUrl, keywords, publishedTime, modifiedTime, jsonLd]);

  return null;
};
