// src/components/MobileAppDev.jsx - Mobile App Development Main Page
import React from "react";
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from "./Webdev/ServiceSidebar";
import MobileAppContent from "./MobileApp/MobileAppContent";
import MobileAppFAQ from "./MobileApp/MobileAppFAQ";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const MobileAppDev = () => {
  const title = "Mobile App Development Company in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies is a leading mobile app development company in Bhubaneswar. We build custom iOS, Android, Flutter, and React Native mobile applications.";
  const canonical = "https://creovatetechnologies.in/services/mobile-app-development";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Mobile App Development Bhubaneswar, iOS App Development, Android App Development, Flutter Development Odisha, React Native Apps"
        canonical={canonical}
        imageAlt="Mobile App Development Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Mobile App Development", url: "/services/mobile-app-development" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Mobile App Development",
            serviceType: "Mobile App Development",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="Mobile App Development"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "Mobile App Development", link: "/services/mobile-app-development" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <MobileAppContent />
            </div>

            {/* Right Sidebar - Services List & FAQ */}
            <div className="lg:col-span-1">
              <ServiceSidebar activeService="/services/mobile-app-development" />
              <MobileAppFAQ />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default MobileAppDev;
