// Centralized Entity SEO & JSON-LD Schema helpers for Creovate Technologies
// Every page connects to the same canonical Organization & WebSite @id graph.

export const SITE_CONFIG = {
  name: "Creovate Technologies",
  alternateName: "Creovate",
  url: "https://creovatetechnologies.in",
  logo: "https://creovatetechnologies.in/assets/images/creovate_new.png",
  defaultImage: "https://creovatetechnologies.in/assets/images/creovate_new.png",
  email: "creovatetechnologies@gmail.com",
  phone: "+91-9827373867",
  phoneDisplay: "+91 9827373867",
  locale: "en_IN",
  description:
    "Creovate Technologies is a website development and digital solutions company in Bhubaneswar, Odisha specializing in web development, MERN stack applications, mobile app development, UI/UX design, AI chatbot integration, business automation, SEO services, digital marketing, and custom software development.",
  address: {
    streetAddress: "Nexus Esplanade",
    addressLocality: "Bhubaneswar",
    addressRegion: "Odisha",
    postalCode: "751001",
    addressCountry: "IN",
  },
  sameAs: [
    "https://www.facebook.com/profile.php?id=61578990689435",
    "https://instagram.com/creovatetechnologies",
    "https://www.linkedin.com/in/creovate-technologies-022201378/",
  ],
};

export const ORG_ID = `${SITE_CONFIG.url}/#organization`;
export const WEBSITE_ID = `${SITE_CONFIG.url}/#website`;

export function buildOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.alternateName,
    url: `${SITE_CONFIG.url}/`,
    logo: {
      "@type": "ImageObject",
      url: SITE_CONFIG.logo,
    },
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      ...SITE_CONFIG.address,
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE_CONFIG.phone,
      email: SITE_CONFIG.email,
      contactType: "customer support",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Odia"],
    },
    sameAs: SITE_CONFIG.sameAs,
  };
}

export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_CONFIG.name,
    alternateName: SITE_CONFIG.alternateName,
    url: `${SITE_CONFIG.url}/`,
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function buildBreadcrumbSchema(items = []) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http")
        ? item.url
        : `${SITE_CONFIG.url}${item.url}`,
    })),
  };
}

export function buildWebPageSchema({
  url,
  title,
  description,
  type = "WebPage",
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name: title,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en-IN",
  };
}

export function buildCreativeWorkSchema({
  url,
  title,
  description,
  image,
  keywords,
  about,
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#project`,
    name: title,
    url,
    description,
    creator: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-IN",
  };
  if (image) schema.image = image;
  if (keywords) schema.keywords = keywords;
  if (about) schema.about = about;
  return schema;
}
