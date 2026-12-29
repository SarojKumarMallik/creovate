import React from "react";
import SEOHead from "./SEO/SEOHead";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
  ORG_ID,
} from "../utils/seo";

import Breadcrumb from "./Breadcrumb";
import service from "../assets/service.webp";
import Servicetech from "./Service/Servicetech";
import Testimonial from "./Home/Testimonial";
import Better from "./Service/Better";

const Service = () => {
  return (
    <>
      <SEOHead
        title="Software Development Services | Creovate Technologies"
        description="Explore our professional software development services including Web Development, Mobile App Development, MERN Stack Development, UI/UX Design, AI Chatbot Integration, Business Automation, SEO, and Custom Software Solutions."
        keywords="Software Development Services, Web Development Services, Mobile App Development, MERN Stack Development, React JS Development, Node JS Development, UI UX Design, Custom Software Development"
        canonical="https://creovatetechnologies.in/services"
        schemas={[
          buildWebPageSchema({
            url: "https://creovatetechnologies.in/services",
            title: "Software Development Services | Creovate Technologies",
            description:
              "Professional Web Development, Mobile App Development, MERN Stack Solutions, and Custom Software Development Services.",
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Services", url: "/services" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Service",
            serviceType: "Software Development",
            provider: { "@id": ORG_ID },
            url: "https://creovatetechnologies.in/services",
            description:
              "Web Development, Mobile App Development, MERN Stack Development, UI/UX Design, and Custom Software Solutions.",
          },
        ]}
      />

      <div className="min-h-screen flex flex-col overflow-hidden">
        <Breadcrumb
          title="Service"
          bgImage={service}
          paths={[
            { name: "Home", link: "/" },
            { name: "Service", link: "/services" },
          ]}
        />

        <Better />
        <Servicetech />
        <Testimonial />
      </div>
    </>
  );
};

export default Service;