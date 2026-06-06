import React, { useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLanguage } from "../context/LanguageContext";
import logo from "../assets/logo.png";
import ThemeToggle from "./ThemeToggle";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { translate } = useLanguage();

  const links = [
    { name: translate("home"), path: "/", section: "hero" },
    { name: translate("menu"), path: "/menu", section: "menu-preview" },
    { name: translate("contact"), path: "/contact", section: null },
    { name: translate("about"), path: "/about", section: null },
  ];

  const handleScrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  const handleNavigation = (link) => {
    setIsOpen(false);

    if (
      (link.path === "/" || link.path === "/menu") &&
      location.pathname === "/"
    ) {
      if (link.section) {
        handleScrollToSection(link.section);
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-[#161B22] border-b border-transparent dark:border-[#30363D] shadow-md transition-colors">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img
              src={logo}
              alt="Burger House"
              className="h-14 w-auto object-contain dark:brightness-0 dark:invert"
            />
          </Link>

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-4">
            <nav className="flex items-center gap-6">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavigation(link)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-orange-500 font-semibold border-b-2 border-orange-500 pb-1"
                      : "text-gray-700 dark:text-[#8B949E] hover:text-orange-500 dark:hover:text-[#58A6FF] transition pb-1"
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
            <ThemeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <LanguageSwitcher />

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100 transition"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden py-4 border-t border-gray-100 dark:border-[#30363D] animate-slide-down">
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => handleNavigation(link)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-orange-500 font-semibold bg-orange-50 dark:bg-[#1c2128] px-4 py-2 rounded-lg"
                      : "text-gray-700 dark:text-[#8B949E] hover:text-orange-500 dark:hover:text-[#58A6FF] hover:bg-orange-50 dark:hover:bg-[#1c2128] px-4 py-2 rounded-lg transition"
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </div>

      <style>
        {`
          @keyframes slide-down {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          .animate-slide-down {
            animation: slide-down 0.2s ease-out;
          }
        `}
      </style>
    </header>
  );
};

export default Navbar;