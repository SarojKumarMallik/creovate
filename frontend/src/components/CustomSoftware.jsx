// src/components/CustomSoftware.jsx - Custom Software Development Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import CustomSoftwareContent from "./CustomSoftware/CustomSoftwareContent";
import CustomSoftwareFAQ from "./CustomSoftware/CustomSoftwareFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const CustomSoftware = () => {
  const title = "Custom Software Development Company in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies is a leading custom software development company in Bhubaneswar. We build enterprise SaaS platforms, bespoke ERP/CRM systems, and cloud microservices.";
  const canonical = "https://creovatetechnologies.in/services/custom-software-development";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Custom Software Development Bhubaneswar, Enterprise SaaS Development, ERP Software Odisha, React Node.js Developer, Cloud Microservices"
        canonical={canonical}
        imageAlt="Custom Software Development Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Custom Software Development", url: "/services/custom-software-development" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Custom Software Development",
            serviceType: "Custom Software Development",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="Custom Software Development"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "Custom Software Development", link: "/services/custom-software-development" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <CustomSoftwareContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/custom-software-development" />
              <CustomSoftwareFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CustomSoftware;
