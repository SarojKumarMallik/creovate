import Hero from "./Home/Hero";
import WhyChooseUs from "./Home/WhyChooseUs";
import ServicesSection from "./Home/ServicesSection";
import TechStack from "./Home/TechStack";
import StatsCounter from "./Home/StatsCounter";
import Testimonial from "./Home/Testimonial";
import Fqasection from "./Home/Fqasection";
import SEOHead from "./SEO/SEOHead";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildWebPageSchema,
} from "../utils/seo";

export default function Home() {
  const title =
    "Website Development, AI Chatbot & Digital Marketing Company in Bhubaneswar | Creovate Technologies";
  const description =
    "Creovate Technologies is a leading Website Development Company in Bhubaneswar providing Web Development, Mobile App Development, AI Chatbot Integration, Business Automation, SEO Services, Digital Marketing, Branding, and Custom Software Development solutions.";
  const canonical = "https://creovatetechnologies.in/";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Website Development Company Bhubaneswar, Web Development Company Odisha, AI Chatbot Development, Business Automation, Mobile App Development, SEO Services Bhubaneswar, Digital Marketing Company Odisha, MERN Stack Development, Custom Software Development, Web Design Company Bhubaneswar, Creovate Technologies"
        canonical={canonical}
        schemas={[
          buildOrganizationSchema(),
          buildWebSiteSchema(),
          buildWebPageSchema({ url: canonical, title, description }),
        ]}
      />

      <main>
        <Hero />
        <WhyChooseUs />
        <ServicesSection />
        <Testimonial />
        <StatsCounter />
        <TechStack />
        <Fqasection />
      </main>
    </>
  );
}
