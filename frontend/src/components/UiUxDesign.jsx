// src/components/UiUxDesign.jsx - UI/UX Design Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import UiUxContent from "./UiUx/UiUxContent";
import UiUxFAQ from "./UiUx/UiUxFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const UiUxDesign = () => {
  const title = "UI/UX Design Studio in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies is a premier UI/UX design agency in Bhubaneswar. We craft human-centric web, mobile, and SaaS interfaces, wireframes, and design systems.";
  const canonical = "https://creovatetechnologies.in/services/ui-ux-design";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="UI UX Design Bhubaneswar, Figma Design Agency, SaaS Product Design, Web Design Odisha, Mobile UI UX, User Experience Consulting"
        canonical={canonical}
        imageAlt="UI/UX Design Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "UI/UX Design", url: "/services/ui-ux-design" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "UI/UX Design",
            serviceType: "UI/UX Design",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="UI/UX Design"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "UI/UX Design", link: "/services/ui-ux-design" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <UiUxContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/ui-ux-design" />
              <UiUxFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default UiUxDesign;
