import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { SITE_CONFIG } from "../../utils/seo";

const API_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");
const seoCache = new Map();

function normalizeRoutePath(pathname = "/") {
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
}

function setUniqueTitle(title) {
  if (!title) return;
  document.title = title;
  const titles = document.head.querySelectorAll("title");
  for (let i = 1; i < titles.length; i += 1) {
    titles[i].remove();
  }
}

function upsertMeta(attr, key, content) {
  const selector = `meta[${attr}="${key}"]`;
  const existing = document.head.querySelectorAll(selector);

  if (!content) {
    existing.forEach((el) => el.remove());
    return;
  }

  let tag = existing[0];
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);

  // Remove any duplicate tags for the same key
  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

function upsertCanonical(href) {
  const existing = document.head.querySelectorAll('link[rel="canonical"]');
  if (!href) {
    existing.forEach((el) => el.remove());
    return;
  }
  let link = existing[0];
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);

  for (let i = 1; i < existing.length; i += 1) {
    existing[i].remove();
  }
}

function replaceJsonLd(schemas) {
  const oldScripts = document.head.querySelectorAll(
    'script[type="application/ld+json"][data-seo-head="true"]'
  );
  oldScripts.forEach((el) => el.remove());

  schemas.forEach((schema) => {
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.setAttribute("data-seo-head", "true");
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  });
}

/**
 * Reusable dynamic SEO head component for pages, projects, services, and blogs.
 * Fetches live overrides from GET /api/seo/lookup?path=<pathname> and updates
 * <head> tags in place so React 19 / index.html never produce duplicate tags.
 */
export default function SEOHead({
  title,
  description,
  keywords,
  canonical,
  image = SITE_CONFIG.defaultImage,
  imageAlt = SITE_CONFIG.name,
  type = "website",
  robots = "index, follow",
  schemas = [],
}) {
  const { pathname } = useLocation();
  const normalizedPath = normalizeRoutePath(pathname);
  const [dynamicSeo, setDynamicSeo] = useState(
    () => seoCache.get(normalizedPath) || null
  );

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    // Show cached value immediately while fetching fresh data from the API
    setDynamicSeo(seoCache.get(normalizedPath) || null);

    fetch(`${API_URL}/seo/lookup?path=${encodeURIComponent(normalizedPath)}`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (!active) return;
        const record = result?.success ? result.data || null : null;
        seoCache.set(normalizedPath, record);
        setDynamicSeo(record);
      })
      .catch((err) => {
        if (err?.name === "AbortError" || !active) return;
        setDynamicSeo(null);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [normalizedPath]);

  const finalTitle = dynamicSeo?.metaTitle || title;
  const finalDescription = dynamicSeo?.metaDescription || description;
  const finalKeywords = dynamicSeo?.metaKeywords || keywords;
  const finalCanonical = dynamicSeo?.canonicalUrl || canonical;
  const finalRobots = dynamicSeo?.robots || robots;
  const finalOgTitle = dynamicSeo?.ogTitle || finalTitle;
  const finalOgDescription = dynamicSeo?.ogDescription || finalDescription;
  const rawImage = dynamicSeo?.ogImage || image;

  const absoluteImage = rawImage?.startsWith("http")
    ? rawImage
    : `${SITE_CONFIG.url}${rawImage?.startsWith("/") ? rawImage : `/${rawImage}`}`;

  let customSchema = null;
  if (dynamicSeo?.schemaJson) {
    try {
      customSchema = JSON.parse(dynamicSeo.schemaJson);
    } catch {
      customSchema = null;
    }
  }

  const validSchemas = [...schemas, customSchema].filter(Boolean);
  const schemasKey = JSON.stringify(validSchemas);

  useEffect(() => {
    setUniqueTitle(finalTitle);

    // Primary SEO
    upsertMeta("name", "description", finalDescription);
    upsertMeta("name", "keywords", finalKeywords || "");
    upsertMeta("name", "author", SITE_CONFIG.name);
    upsertMeta("name", "robots", finalRobots);
    upsertCanonical(finalCanonical || "");

    // Open Graph (Facebook, WhatsApp, LinkedIn)
    upsertMeta("property", "og:type", type);
    upsertMeta("property", "og:site_name", SITE_CONFIG.name);
    upsertMeta("property", "og:title", finalOgTitle);
    upsertMeta("property", "og:description", finalOgDescription);
    upsertMeta("property", "og:url", finalCanonical || "");
    upsertMeta("property", "og:image", absoluteImage);
    upsertMeta("property", "og:image:alt", imageAlt);
    upsertMeta("property", "og:locale", SITE_CONFIG.locale);

    // Twitter / X Card
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", finalOgTitle);
    upsertMeta("name", "twitter:description", finalOgDescription);
    upsertMeta("name", "twitter:image", absoluteImage);
    upsertMeta("name", "twitter:image:alt", imageAlt);

    // Structured Data (JSON-LD)
    replaceJsonLd(JSON.parse(schemasKey));
  }, [
    finalTitle,
    finalDescription,
    finalKeywords,
    finalCanonical,
    finalRobots,
    finalOgTitle,
    finalOgDescription,
    absoluteImage,
    imageAlt,
    type,
    schemasKey,
  ]);

  return null;
}
