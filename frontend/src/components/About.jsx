import React from 'react'
import Abouthero from './About/Abouthero'
import Breadcrumb from "./Breadcrumb"; // ✅ Import Breadcrumb
import Aboutprinciples from './About/Aboutprinciples';
import Aboutprogress from './About/Aboutprogress';
import Footer from "./Footer";
import Aboutcorevalues from './About/Aboutcorevalues';
import ContactCTA from "./Home/ContactCTA";
import aboutbred from "../assets/about-us.webp";
import Fqasection from './Home/Fqasection';


import SEOHead from "./SEO/SEOHead";
import {
  buildBreadcrumbSchema,
  buildWebPageSchema,
  ORG_ID,
} from "../utils/seo";

const About = () => {
  const title =
    "About Creovate Technologies | Website Development & Digital Solutions Company in Bhubaneswar";
  const description =
    "Learn about Creovate Technologies, a website development and digital solutions company in Bhubaneswar specializing in web development, mobile apps, AI chatbot integration, business automation, SEO services, digital marketing, and custom software development.";
  const canonical = "https://creovatetechnologies.in/about";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="About Creovate Technologies, Website Development Company Bhubaneswar, Software Development Company Odisha, AI Chatbot Development, Business Automation Services, Mobile App Development Company, SEO Services Bhubaneswar, Digital Marketing Company Odisha, Custom Software Development"
        canonical={canonical}
        schemas={[
          buildWebPageSchema({
            url: canonical,
            title,
            description,
            type: "AboutPage",
          }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "About Us", url: "/about" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "AboutPage",
            "@id": `${canonical}#about`,
            url: canonical,
            name: title,
            mainEntity: { "@id": ORG_ID },
          },
        ]}
      />

      <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
        {/* Breadcrumb */}
              <Breadcrumb
  title="About Us"
  bgImage={aboutbred}
  paths={[
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
  ]}
/>

              <Abouthero/>
              <Aboutprogress/>
              {/* <Aboutprinciples/> */}
              <Aboutcorevalues/>

              <Fqasection/>
               
              
      </div>
    
    </>
    
  )
}

export default About