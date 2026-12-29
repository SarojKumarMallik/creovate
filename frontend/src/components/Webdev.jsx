// Webdev.jsx - Main Component
import React from 'react';
import aboutbred from "../assets/about-us.webp";
import Breadcrumb from "./Breadcrumb";
import ServiceSidebar from './Webdev/ServiceSidebar';
import FAQSection from './Webdev/FAQSection';
import ServiceContent from './Webdev/ServiceContent';
import SEOHead from './SEO/SEOHead';
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from '../utils/seo';

const Webdev = () => {
  const title = "Web Development Company in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies offers custom web development in Bhubaneswar using React, Next.js, Node.js, Express, and MongoDB for fast, responsive business websites.";
  const canonical = "https://creovatetechnologies.in/services/web-development";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Web Development Bhubaneswar, MERN Stack Development, React JS Development, Website Design Company Odisha, Creovate Technologies"
        canonical={canonical}
        imageAlt="Web Development Services by Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
            { name: "Web Development", url: "/services/web-development" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Web Development",
            serviceType: "Web Development",
            provider: { "@id": ORG_ID },
            url: canonical,
            description,
            areaServed: "IN",
          },
        ]}
      />

      <Breadcrumb
        title="Web Development"
        bgImage={aboutbred}
        paths={[
          { name: "Home", link: "/" },
          { name: "Services", link: "/services" },
          { name: "Web Development", link: "/services/web-development" },
        ]}
      />

      {/* Main Content Section */}
      <section className="py-12 md:py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            {/* Left Content - Service Details */}
            <div className="lg:col-span-2">
              <ServiceContent />
            </div>

            {/* Right Sidebar - Services List */}
            <div className="lg:col-span-1">
              <ServiceSidebar />
              <FAQSection />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Webdev;