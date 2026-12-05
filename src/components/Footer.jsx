import { FaGithub, FaLinkedin, FaTelegramPlane } from "react-icons/fa";
import logo from "../assets/logo.png";

// Havolalarni o'zingnikiga almashtir
const socialLinks = [
  {
    icon: FaGithub,
    url: "https://github.com/nazarbeksunnatov",
    label: "GitHub",
  },
  {
    icon: FaLinkedin,
    url: "https://linkedin.com/in/your-username",
    label: "LinkedIn",
  },
  {
    icon: FaTelegramPlane,
    url: "https://t.me/sunnatov_nazarbek",
    label: "Telegram",
  },
];

const Footer = ({ darkMode }) => {
  const currentYear = new Date().getFullYear();

  // Kontrast: dark da #9ca3af, light da #4b5563 (o'qilishi yaxshi)
  const mutedColor = darkMode ? "#9ca3af" : "#4b5563";

  return (
    <footer
      style={{
        background: darkMode
          ? "linear-gradient(to bottom, #000000, #111827)"
          : "linear-gradient(to bottom, #f3f4f6, #e5e7eb)",
        borderColor: darkMode ? "#374151" : "#d1d5db",
      }}
      className="border-t"
    >
      <div className="container mx-auto px-5 sm:px-6 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo va tavsif */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <img
              src={logo}
              alt="Nazarbek"
              className={`h-10 w-auto ${darkMode ? "" : "invert"}`}
            />
            <p className="text-sm" style={{ color: mutedColor }}>
              Frontend Developer · Tashkent, Uzbekistan
            </p>
          </div>

          {/* Ijtimoiy tarmoqlar */}
          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, url, label }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-linear-to-r from-orange-500 to-amber-500 text-white hover:scale-110 hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
              >
                <Icon className="text-lg" aria-hidden="true" />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p
            className="text-sm text-center md:text-right"
            style={{ color: mutedColor }}
          >
            © {currentYear} Nazarbek Sunnatov. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;