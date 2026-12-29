import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Footer from "./components/Footer";
import Floatingcontact from "./components/Floatingcontact/Floatingcontact.jsx";
import Chatbot from "./components/Chatbot/Chatbot.jsx";

// Components
import Navbar from "./components/Navbar/Navbar";
import Contact from "./components/Contact";
import Home from "./components/Home";
import About from "./components/About";
import Service from "./components/Service";
import Projects from "./components/Projects";
import ProjectDetail from "./components/Projects/ProjectDetail";
import Blog from "./components/Blog";
import Career from "./components/Career";
import Singleblog from "./components/Blog/Singleblog.jsx";
import Webdev from "./components/Webdev.jsx";
import MobileAppDev from "./components/MobileAppDev.jsx";
import UiUxDesign from "./components/UiUxDesign.jsx";
import AiChatbot from "./components/AiChatbot.jsx";
import BusinessAutomation from "./components/BusinessAutomation.jsx";
import CustomSoftware from "./components/CustomSoftware.jsx";
import SeoServices from "./components/SeoServices.jsx";
import DigitalMarketing from "./components/DigitalMarketing.jsx";
import NotFound from "./components/NotFound.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/services" element={<Service />} />
        <Route path="/service" element={<Navigate to="/services" replace />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/blog" element={<Navigate to="/blogs" replace />} />
        <Route path="/career" element={<Career />} />
        <Route path="/blog/:slug" element={<Singleblog />} />
        <Route path="/services/web-development" element={<Webdev />} />
        <Route
          path="/services/mobile-app-development"
          element={<MobileAppDev />}
        />
        <Route path="/services/ui-ux-design" element={<UiUxDesign />} />
        <Route
          path="/services/ai-chatbot-integration"
          element={<AiChatbot />}
        />
        <Route
          path="/services/business-automation"
          element={<BusinessAutomation />}
        />
        <Route
          path="/services/custom-software-development"
          element={<CustomSoftware />}
        />
        <Route path="/services/seo-services" element={<SeoServices />} />
        <Route
          path="/services/digital-marketing"
          element={<DigitalMarketing />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
      <Floatingcontact />
      <Chatbot />
    </Router>
  );
}

export default App;
