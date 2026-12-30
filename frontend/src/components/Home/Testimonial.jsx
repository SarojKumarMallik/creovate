// src/components/Home/Testimonial.jsx
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import male from "../../assets/male.png";
import female from "../../assets/female.png";

const API_URL = (import.meta.env.VITE_API_URL || "/api").replace(/\/+$/, "");

export default function AutoSlideTestimonial() {
  const [testimonials, setTestimonials] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [current, setCurrent] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(2);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    fetch(`${API_URL}/testimonials?status=active`, {
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (!active) return;
        if (result?.success && Array.isArray(result.data)) {
          setTestimonials(
            result.data.map((item, idx) => ({
              id: item._id || `${item.name}-${idx}`,
              name: item.name,
              role: [item.role, item.company].filter(Boolean).join(", "),
              message: item.message,
              avatar: idx % 2 === 0 ? male : female,
            }))
          );
          setCurrent(0);
        } else {
          setTestimonials([]);
        }
      })
      .catch((err) => {
        if (err?.name === "AbortError" || !active) return;
        setTestimonials([]);
      })
      .finally(() => {
        if (active) setLoaded(true);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const length = testimonials.length;
  const effectiveItemsPerSlide = Math.min(itemsPerSlide, Math.max(length, 1));
  const totalSlides = Math.ceil(length / effectiveItemsPerSlide);

  // Update items per slide based on screen size
  useEffect(() => {
    const updateItemsPerSlide = () => {
      setItemsPerSlide(window.innerWidth < 640 ? 1 : 2);
    };

    updateItemsPerSlide();
    window.addEventListener("resize", updateItemsPerSlide);
    return () => window.removeEventListener("resize", updateItemsPerSlide);
  }, []);

  // Keep slide index within bounds when viewport or data changes
  useEffect(() => {
    if (totalSlides > 0 && current >= totalSlides) {
      setCurrent(0);
    }
  }, [current, totalSlides]);

  // Auto-slide only when there is more than 1 slide
  useEffect(() => {
    if (totalSlides <= 1) return undefined;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % totalSlides);
    }, 4000);
    return () => clearInterval(interval);
  }, [totalSlides]);

  // Hide section until real testimonials are loaded and available
  if (!loaded || length === 0) {
    return null;
  }

  const startIndex = current * effectiveItemsPerSlide;
  const currentItems = testimonials.slice(
    startIndex,
    startIndex + effectiveItemsPerSlide
  );

  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 bg-gradient-to-br from-purple-50 to-pink-50 overflow-x-hidden overflow-y-visible min-w-0">
      <div className="max-w-7xl mx-auto text-center mb-10 sm:mb-12 md:mb-14 min-w-0">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-900 leading-tight break-words">
          What Our <span className="text-orange-500">Clients Say</span>
        </h2>
        <p className="text-gray-600 mt-3 sm:mt-4 text-sm sm:text-base break-words px-2">
          Trusted by businesses across Odisha and India for web development, mobile apps,
          UI/UX design, AI solutions, and digital transformation services.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto min-w-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.6 }}
            className={`grid gap-8 sm:gap-6 min-w-0 ${
              currentItems.length === 1
                ? "grid-cols-1 max-w-2xl mx-auto"
                : "grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {currentItems.map((testimonial) => (
              <div
                key={testimonial.id}
                className="relative bg-white/30 backdrop-blur-md border border-purple-200 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-xl min-w-0"
              >
                {/* Quote background */}
                <svg
                  className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-purple-100 absolute top-4 sm:top-6 left-4 sm:left-6 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M7.17 6A5.17 5.17 0 0 0 2 11.17V17h5.17V11.17h.06L7.17 6zm10 0a5.17 5.17 0 0 0-5.17 5.17V17H17v-5.83h.06L17.17 6z" />
                </svg>

                {/* Avatar */}
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full border-4 border-purple-500 absolute -top-7 sm:-top-8 md:-top-10 left-1/2 transform -translate-x-1/2 shadow-lg"
                />

                {/* Message */}
                <p className="text-gray-800 italic mt-8 sm:mt-10 md:mt-12 text-center text-sm sm:text-base break-words">
                  &ldquo;{testimonial.message}&rdquo;
                </p>

                {/* Name and role */}
                <div className="mt-4 sm:mt-5 md:mt-6 text-center min-w-0">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 break-words">
                    {testimonial.name}
                  </h3>
                  {testimonial.role && (
                    <p className="text-xs sm:text-sm text-purple-700 mt-0.5 break-words">
                      {testimonial.role}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        {totalSlides > 1 && (
          <div className="flex justify-center mt-6 sm:mt-8 gap-1.5 sm:gap-2 flex-wrap">
            {Array.from({ length: totalSlides }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to testimonial slide ${idx + 1}`}
                className={`h-2.5 sm:h-3 rounded-full cursor-pointer transition-all duration-300 ${
                  idx === current
                    ? "bg-purple-600 w-6 sm:w-8"
                    : "bg-purple-200 w-2.5 sm:w-3"
                }`}
                onClick={() => setCurrent(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
