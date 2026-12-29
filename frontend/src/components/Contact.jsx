import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import Breadcrumb from "./Breadcrumb";
import { motion } from "framer-motion";
import contact from "../assets/contact.webp";
import SEOHead from "./SEO/SEOHead";
import { buildBreadcrumbSchema, buildWebPageSchema, ORG_ID } from "../utils/seo";

const API_URL = import.meta.env.VITE_API_URL || "/api";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", text: "" });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({ state: "error", text: "Please fill in your name, email, and message." });
      return;
    }

    setStatus({ state: "submitting", text: "" });
    try {
      const response = await fetch(`${API_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          state: "success",
          text: result.message || "Thank you! Your message has been sent.",
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          state: "error",
          text: result.message || "Could not send message. Please try again.",
        });
      }
    } catch {
      setStatus({
        state: "error",
        text: "Network error. Please call or WhatsApp us at +91 9827373867.",
      });
    }
  };

  const title = "Contact Us | Creovate Technologies";
  const description =
    "Get in touch with Creovate Technologies for web development, mobile app development, MERN stack solutions, UI/UX design, and custom software development services.";
  const canonical = "https://creovatetechnologies.in/contact";

  return (
    <>
      <SEOHead
        title={title}
        description={description}
        keywords="Contact Creovate Technologies, Software Company Bhubaneswar, Web Development Company, Mobile App Development, MERN Stack Development, IT Services Odisha"
        canonical={canonical}
        schemas={[
          buildWebPageSchema({ url: canonical, title, description, type: "ContactPage" }),
          buildBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Contact Us", url: "/contact" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ContactPage",
            name: "Contact Us",
            url: canonical,
            mainEntity: { "@id": ORG_ID },
          },
        ]}
      />

      {/* Existing Contact Page JSX */}

      <div className="min-h-screen bg-gray-50 flex flex-col overflow-hidden">
        {/* Breadcrumb */}
        {/* Breadcrumb */}
        <Breadcrumb
          title="Contact Us"
          bgImage={contact}
          paths={[
            { name: "Home", link: "/" },
            { name: "Contact Us", link: "/contact" },
          ]}
        />

        {/* Contact Section */}
        <section className="relative max-w-7xl w-full mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side - Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-extrabold text-[#0B1B52] mb-6 leading-tight">
              Let’s{" "}
              <span className="bg-gradient-to-r from-[#FF6B00] to-[#2563EB] bg-clip-text text-transparent">
                Connect
              </span>
            </h2>

            <p className="text-gray-600 text-lg">
              Have questions, suggestions, or need assistance? Our team is just a
              click away. Reach out and let’s make something amazing happen together.
            </p>

            <div className="grid gap-6">

              {/* Phone */}
              <motion.a
                href="tel:+919827373867"
                whileHover={{ scale: 1.03, y: -3 }}
                className="flex items-center gap-4 bg-white border border-slate-100 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <Phone className="text-[#FF6B00] w-8 h-8 shrink-0" />
                <div>
                  <p className="font-semibold text-[#0B1B52]">
                    +91 9827373867
                  </p>
                </div>
              </motion.a>

              {/* Email */}
              <motion.a
                href="mailto:creovatetechnologies@gmail.com"
                whileHover={{ scale: 1.03, y: -3 }}
                className="flex items-center gap-4 bg-white border border-slate-100 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <Mail className="text-[#FF6B00] w-8 h-8 shrink-0" />
                <div>
                  <p className="font-semibold text-[#0B1B52] break-all">
                    creovatetechnologies@gmail.com
                  </p>
                </div>
              </motion.a>

              {/* Address */}
              <motion.div
                whileHover={{ scale: 1.03, y: -3 }}
                className="flex items-center gap-4 bg-white border border-slate-100 p-5 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              >
                <MapPin className="text-[#FF6B00] w-8 h-8" />
                <div>

                  <p className="font-semibold text-[#0B1B52]">
                    Nexus Esplanade, Bhubaneswar
                  </p>
                </div>
              </motion.div>

            </div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Gradient Background Glow */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-100 via-white to-orange-100 rounded-3xl blur-2xl"></div>

            <div className="bg-white border border-slate-100 p-8 rounded-3xl shadow-2xl">
              <h3 className="text-2xl font-bold text-[#0B1B52] mb-6">
                Send us a Message
              </h3>

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-gray-600">
                    Name
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] outline-none transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-gray-600">
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] outline-none transition"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-gray-600">
                    Message
                  </label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message..."
                    className="w-full mt-1 px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-[#2563EB] focus:border-[#2563EB] outline-none transition"
                  ></textarea>
                </div>

                {status.state === "success" && (
                  <div className="flex items-start gap-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 p-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{status.text}</span>
                  </div>
                )}

                {status.state === "error" && (
                  <div className="flex items-start gap-2 rounded-xl bg-red-50 border border-red-200 text-red-700 p-3 text-sm">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <span>{status.text}</span>
                  </div>
                )}

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={status.state === "submitting"}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#0B1B52] via-[#2563EB] to-[#FF6B00] text-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer disabled:opacity-60"
                >
                  <Send className="w-5 h-5" />
                  {status.state === "submitting" ? "Sending..." : "Send Message"}
                </motion.button>
              </form>
            </div>
          </motion.div>
        </section>




      </div>
    </>

  );
}
