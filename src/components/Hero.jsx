import instagram from "../assets/instagram.png";
import github from "../assets/github.png";
import telegram from "../assets/telegram.png";
import linkedIn from "../assets/linkedIn.png";
import CV from "../assets/CV.pdf";

import { DownloadIcon, Mail } from "lucide-react";
import CodeEditor from "./CodeEditor";


const socialIcons = [
  { icon: linkedIn, alt: "LinkedIn", link: "https://linkedIn.com/sunnatov_nazarbek" },
  { icon: github, alt: "GitHub", link: "https://github.com/nazarbeksunnatov" },
  { icon: telegram, alt: "Telegram", link: "https://t.me/sunnatov_nazarbek" },
  { icon: instagram, alt: "Instagram", link: "https://instagram.com/sunnatov_nazarbek" },
];

const darkTheme = {
  textPrimary: "text-white",
  textSecondary: "text-gray-300",
};

const lightTheme = {
  textPrimary: "text-gray-900",
  textSecondary: "text-gray-700",
};

const Hero = ({ darkMode }) => {
  const theme = darkMode ? darkTheme : lightTheme;

  return (
    <section
      id="home"
      className="relative overflow-hidden min-h-screen flex items-center"
    >
      <div className="container mx-auto flex flex-col lg:flex-row items-center justify-between px-4 sm:px-8 lg:px-10 xl:px-18 pt-28 pb-12 lg:gap-8">
        {/* Left Side */}
        <div className="lg:w-1/2 w-full flex flex-col lg:items-start items-center text-center lg:text-left mb-12 lg:mb-0">
          {/* Social Icons */}
          <div className="flex justify-center lg:justify-start gap-4 sm:gap-6 mb-6 sm:mb-7 w-full">
            {socialIcons.map((social, index) => (
              <a
                key={social.alt}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.alt}
                data-aos="fade-up"
                data-aos-delay={400 + index * 100}
                className="hover:scale-110 transition-transform duration-300 focus-visible:outline-2 focus-visible:outline-orange-500 rounded-full"
              >
                <img
                  src={social.icon}
                  alt=""
                  className={`w-8 h-8 sm:w-10 sm:h-10 object-contain ${
                    darkMode ? "" : "brightness-90"
                  }`}
                />
              </a>
            ))}
          </div>

          {/* Heading */}
          <h1
            className={`text-3xl sm:text-4xl lg:text-5xl mb-4 font-bold ${theme.textPrimary}`}
            data-aos="fade-up"
            data-aos-delay="500"
          >
            Hi I'm Nazarbek
          </h1>

          {/* Description */}
          <p
            className={`mb-6 sm:mb-8 leading-relaxed max-w-md sm:max-w-lg ${theme.textSecondary}`}
            data-aos="fade-up"
            data-aos-delay="600"
          >
           I'm a frontend developer focused on creating clean, user-friendly, and responsive web interfaces. I enjoy working on both the client and server sides of projects, and have been involved in developing full-stack applications using modern tools and frameworks. Check out my project portfolio and resume
          </p>

          {/* Buttons */}
          <div
            className="w-full flex flex-col sm:flex-row justify-center lg:justify-start gap-3 sm:gap-4 pt-4 sm:pt-6"
            data-aos="fade-up"
            data-aos-delay="700"
          >
            {/* Download CV */}
            <a
              href={CV}
              download="Nazarbek-CV.pdf"
              className="w-full sm:w-auto inline-flex items-center justify-center text-white bg-linear-to-r from-orange-500 to-amber-500 py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold hover:shadow-[0_0_40px_rgba(255,165,0,0.7)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500"
            >
              <DownloadIcon className="w-4 h-4 sm:h-5 sm:w-5 mr-2" />
              Download CV
            </a>

            {/* Contact Me */}
            <a
              href="#contact"
              className={`w-full sm:w-auto inline-flex items-center justify-center ${
                darkMode ? "text-white" : "text-gray-800"
              } border-2 border-orange-500 hover:bg-orange-600 hover:text-white py-3 px-6 sm:px-8 rounded-full text-base sm:text-lg font-semibold hover:shadow-[0_0_40px_rgba(255,165,0,0.7)] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500`}
            >
              <Mail className="w-4 h-4 sm:h-5 sm:w-5 mr-2" />
              Contact Me
            </a>
          </div>
        </div>

        {/* Right Side - Code Editor */}
        <div
          className="lg:w-1/2 w-full max-w-md lg:max-w-lg flex justify-center"
          data-aos="fade-left"
          data-aos-delay="400"
        >
          <div className="relative w-full flex justify-center">
            {/* Orange Glow */}
            <div
              aria-hidden="true"
              className="absolute w-64 h-64 sm:w-80 sm:h-80 bg-orange-500 rounded-full blur-[100px] opacity-10"
            />
            <CodeEditor darkMode={darkMode} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;