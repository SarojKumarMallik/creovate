import { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import TopBar from "./TopBar";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Services", link: "/services" },
    { name: "Projects", link: "/projects" },
    { name: "Career", link: "/career" },
    { name: "Blog", link: "/blogs" },
    { name: "Contact Us", link: "/contact" },
  ];

  return (
    <header className="w-full shadow-md sticky top-0 z-50 bg-white">
      {/* Top Contact Bar (hidden on mobile) */}
      <div className="hidden md:block">
        <TopBar />
      </div>

      {/* Main Navbar */}
      <div className="bg-white px-4 md:px-6 lg:px-10 flex items-center justify-between h-[58px] sm:h-[62px]">
        {/* Logo */}
        <Link to="/" className="flex items-center shrink-0">
          <img
            src="/assets/images/creovate_new.png"
            alt="Creovate Technologies"
            className="h-[40px] sm:h-[44px] md:h-[46px] w-auto object-contain select-none"
          />
        </Link>

        {/* Desktop Menu */}
        <nav aria-label="Primary Navigation" className="hidden md:flex">
          <ul className="flex md:space-x-4 lg:space-x-8 md:text-[13px] lg:text-[15px] font-semibold text-gray-700 whitespace-nowrap">
            {menuItems.map((item) => (
              <li key={item.link}>
                <Link
                  to={item.link}
                  className="hover:text-orange-500 transition duration-150 py-1"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Get Free Demo Button (Desktop) */}
        <Link
          to="/contact"
          className="hidden md:inline-block px-3.5 lg:px-4 py-1.5 text-xs lg:text-sm font-bold text-white rounded-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 hover:from-orange-600 hover:to-orange-700 whitespace-nowrap shrink-0"
        >
          Get Free Demo
        </Link>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-gray-700 p-1"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Navigation Menu"
        >
          {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-3/4 max-w-xs bg-white shadow-lg transform transition-transform duration-300 z-40 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 border-b gap-3">
          <img
            src="/assets/images/creovate_new.png"
            alt="Creovate Technologies"
            className="max-w-[160px] w-auto h-10 object-contain"
          />
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-700 shrink-0 p-1"
            aria-label="Close Navigation Menu"
          >
            <FaTimes size={22} />
          </button>
        </div>

        <ul className="flex flex-col space-y-5 px-6 py-6 text-gray-700 text-base font-medium">
          {menuItems.map((item) => (
            <li key={item.link}>
              <Link
                to={item.link}
                className="hover:text-orange-500 transition text-lg"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </Link>
            </li>
          ))}

          {/* Mobile Button */}
          <li>
            <Link
              to="/contact"
              className="block text-center px-6 py-3 text-base font-bold text-white rounded-full bg-gradient-to-r from-orange-500 to-orange-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:from-orange-600 hover:to-orange-700"
              onClick={() => setIsOpen(false)}
            >
              Get Free Demo
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
