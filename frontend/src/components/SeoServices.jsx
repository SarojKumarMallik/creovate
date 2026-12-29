// src/components/SeoServices.jsx - SEO Services Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import SeoContent from "./SeoServices/SeoContent";
import SeoFAQ from "./SeoServices/SeoFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const SeoServices = () => {
  const title = "Best SEO Agency in Bhubaneswar | Search Engine Optimization | Creovate";
  const description =
    "Creovate Technologies is the premier SEO company in Bhubaneswar. We provide technical SEO audits, high-intent keyword ranking, on-page optimization, and high-authority link building.";
  const canonical = "https://creovatetechnologies.in/services/seo-services";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="SEO Services Bhubaneswar, Best SEO Agency Odisha, Technical SEO Audit, Google First Page Ranking, Local SEO Bhubaneswar"
        canonical={canonical}
        imageAlt="SEO Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "SEO Services", url: "/services/seo-services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "SEO Services",
            serviceType: "Search Engine Optimization",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="SEO Services"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "SEO Services", link: "/services/seo-services" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <SeoContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/seo-services" />
              <SeoFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default SeoServices;
