// src/components/DigitalMarketing.jsx - Digital Marketing Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import DigitalMarketingContent from "./DigitalMarketing/DigitalMarketingContent";
import DigitalMarketingFAQ from "./DigitalMarketing/DigitalMarketingFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const DigitalMarketing = () => {
  const title = "Top Digital Marketing Agency in Bhubaneswar | Performance Ads | Creovate";
  const description =
    "Creovate Technologies is the leading performance digital marketing agency in Bhubaneswar. We run high-ROAS Meta Ads, Google Ads, LinkedIn B2B lead generation, and social media growth.";
  const canonical = "https://creovatetechnologies.in/services/digital-marketing";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Digital Marketing Bhubaneswar, Meta Ads Agency Odisha, Google Ads Company, Performance Marketing India, Social Media Marketing Bhubaneswar"
        canonical={canonical}
        imageAlt="Digital Marketing Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Digital Marketing", url: "/services/digital-marketing" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Digital Marketing",
            serviceType: "Digital Marketing",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="Digital Marketing"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "Digital Marketing", link: "/services/digital-marketing" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <DigitalMarketingContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/digital-marketing" />
              <DigitalMarketingFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default DigitalMarketing;
