// src/components/BusinessAutomation.jsx - Business Automation Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import BusinessAutomationContent from "./BusinessAutomation/BusinessAutomationContent";
import BusinessAutomationFAQ from "./BusinessAutomation/BusinessAutomationFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const BusinessAutomation = () => {
  const title = "Business Automation & RPA Services in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies delivers enterprise business automation, workflow orchestration, robotic process automation (RPA), and CRM-ERP integrations in Bhubaneswar.";
  const canonical = "https://creovatetechnologies.in/services/business-automation";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Business Automation Bhubaneswar, RPA Services, Workflow Automation, CRM ERP Integration, Python Automation Odisha"
        canonical={canonical}
        imageAlt="Business Automation Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Business Automation", url: "/services/business-automation" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Business Automation",
            serviceType: "Business Automation",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="Business Automation"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "Business Automation", link: "/services/business-automation" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <BusinessAutomationContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/business-automation" />
              <BusinessAutomationFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default BusinessAutomation;
