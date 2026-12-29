import React from "react";
import Breadcrumb from "./Breadcrumb";
import blogbread from "../assets/blog.webp";
import Allblog from "./Blog/Allblog";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const Blog = () => {
  const title = "Blog | Creovate Technologies";
  const description =
    "Explore the latest insights, tutorials, industry trends, web development guides, software development tips, and technology updates from Creovate Technologies.";
  const canonical = "https://creovatetechnologies.in/blogs";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Technology Blog, Web Development Blog, Software Development Blog, React JS Blog, MERN Stack Blog, Mobile App Development Blog, Creovate Technologies"
        canonical={canonical}
        imageAlt="Creovate Technologies Blog"
        schemas={[
          buildWebPageSchema({ url: canonical, title, description, type: "CollectionPage" }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Blogs", url: "/blogs" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Creovate Technologies Blog",
            url: canonical,
            description:
              "Technology articles, software development tutorials, and industry insights from Creovate Technologies.",
            publisher: { "@id": ORG_ID },
          },
        ]}
      />

      <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
        <Breadcrumb
          title="Blog"
          bgImage={blogbread}
          paths={[
            { name: "Home", link: "/" },
            { name: "Blog", link: "/blogs" },
          ]}
        />

        <Allblog />
      </div>
    </>
  );
};

export default Blog;