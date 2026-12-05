
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Moon, Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const navItems = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Skills", link: "#skills" },
  { name: "Projects", link: "#projects" },
  { name: "Contact", link: "#contact" },
];

function Navbar({ darkMode, toggleDarkMode }) {
  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Navbar ranglari
  const navBg = darkMode
    ? "bg-gray-800"
    : "bg-white";

  const textColor = darkMode
    ? "text-gray-300"
    : "text-gray-800";

  const activeColor = "text-orange-500";

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.link.slice(1)))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-40% 0px -55% 0px",
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // Navigation link
  const renderNavLinks = (mobile = false) => (
    navItems.map((item) => {
      const isActive = activeSection === item.link.slice(1);

      return (
        <a
          key={item.name}
          href={item.link}
          onClick={handleLinkClick}
          className={`relative font-medium transition-colors duration-300 ${
            mobile ? "block text-center py-3 rounded-lg" : ""
          } ${
            isActive
              ? activeColor
              : `${textColor} hover:text-orange-500`
          } ${
            mobile && isActive
              ? darkMode
                ? "bg-gray-700"
                : "bg-orange-50"
              : ""
          }`}
        >
          {item.name}

          {!mobile && isActive && (
            <motion.div
              layoutId="navbar-indicator"
              className="absolute -bottom-2 left-0 right-0 h-0.5 rounded-full bg-orange-500"
            />
          )}
        </a>
      );
    })
  );

  return (
    <div className="fixed top-4 left-0 w-full z-50 px-4">

      <div className="max-w-fit mx-auto relative">

        {/* Navbar */}
        <motion.nav
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4 }}
          className={`${navBg} rounded-2xl shadow-lg px-4 lg:px-8 py-3`}
        >

          <div className="flex items-center justify-between gap-5">

            {/* Logo */}
            <a
              href="#home"
              onClick={handleLinkClick}
              aria-label="Home"
            >
              <img
                src={logo}
                alt="NS"
                className={`h-10 w-auto ${
                  darkMode ? "" : "invert"
                }`}
              />
            </a>

            {/* Desktop navigation */}
            <div className="hidden lg:flex items-center gap-6">
              {renderNavLinks()}
            </div>

            {/* Dark mode and Mobile menu */}
            <div className="flex items-center gap-2">

              {/* Dark / Light mode */}
              <button
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                className="p-2 rounded-full hover:scale-110 transition-transform"
              >
                {darkMode ? (
                  <Sun className="w-5 h-5 text-yellow-300" />
                ) : (
                  <Moon className="w-5 h-5 text-gray-700" />
                )}
              </button>

              {/* Hire Me */}
              <a
                href="#contact"
                className="hidden lg:block px-5 py-2 rounded-full font-semibold text-white bg-linear-to-r from-orange-500 to-amber-500 hover:shadow-lg transition-shadow"
              >
                Hire Me
              </a>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Toggle menu"
                aria-expanded={isMenuOpen}
                className={`lg:hidden p-2 rounded-lg ${
                  darkMode ? "bg-gray-700" : "bg-gray-200"
                }`}
              >
                {isMenuOpen ? (
                  <X className={darkMode ? "text-white" : "text-gray-800"} />
                ) : (
                  <Menu className={darkMode ? "text-white" : "text-gray-800"} />
                )}
              </button>

            </div>
          </div>
        </motion.nav>

        {/* Mobile navigation */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={`absolute top-full left-0 right-0 mt-3 p-4 rounded-xl shadow-xl border lg:hidden ${
                darkMode
                  ? "bg-gray-900 border-gray-700"
                  : "bg-white border-gray-200"
              }`}
            >
              <div className="flex flex-col gap-2">
                {renderNavLinks(true)}

                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="block text-center py-3 rounded-lg font-semibold text-white bg-linear-to-r from-orange-500 to-amber-500"
                >
                  Hire Me
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}

export default Navbar;
