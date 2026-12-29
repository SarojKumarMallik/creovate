import React from "react";
import Breadcrumb from "./Breadcrumb";
import career from "../assets/career.webp";
import Joinourteam from "./Career/Joinourteam";
import Opennings from "./Career/Opennings";
import Howwehire from "./Career/Howwehire";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema } from "../utils/seo";

const Career = () => {
  const title = "Careers | Creovate Technologies";
  const description =
    "Explore exciting career opportunities at Creovate Technologies. Join our team of developers, designers, and innovators building cutting-edge digital solutions.";
  const canonical = "https://creovatetechnologies.in/career";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Careers at Creovate Technologies, Software Developer Jobs, React Developer Jobs, MERN Stack Developer Jobs, IT Jobs Bhubaneswar, Web Developer Careers"
        canonical={canonical}
        imageAlt="Careers at Creovate Technologies"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Career", url: "/career" },
          ]),
        ]}
      />

      <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
        <Breadcrumb
          title="Career"
          bgImage={career}
          paths={[
            { name: "Home", link: "/" },
            { name: "Career", link: "/career" },
          ]}
        />

        <Joinourteam />
        <Opennings />
        <Howwehire />
      </div>
    </>
  );
};

export default Career;