import React from "react";
import Breadcrumb from "./Breadcrumb";
import serviceBg from "../assets/service.webp";
import AllProjects from "./Projects/AllProjects";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema } from "../utils/seo";

const Projects = () => {
  return (
    <>
      <SEOHead
        title="Projects & Case Studies | Creovate Technologies"
        description="Explore our portfolio of real estate, construction, travel, and NGO websites designed and developed by Creovate Technologies."
        keywords="Projects, Portfolio, Web Development Projects, Real Estate Website, Construction Website, Travel Website, NGO Website, Creovate Technologies"
        canonical="https://creovatetechnologies.in/projects"
        schemas={[
          buildWebPageSchema({
            url: "https://creovatetechnologies.in/projects",
            title: "Projects & Case Studies | Creovate Technologies",
            description:
              "Portfolio of real-world websites and case studies by Creovate Technologies.",
            type: "CollectionPage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Projects", url: "/projects" },
          ]),
        ]}
      />

      <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
        <Breadcrumb
          title="Projects"
          bgImage={serviceBg}
          paths={[
            { name: "Home", link: "/" },
            { name: "Projects", link: "/projects" },
          ]}
        />

        <AllProjects />
      </div>
    </>
  );
};

export default Projects;
