
import { useState } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import {
  FaGithub,
  FaTelegramPlane,
  FaLinkedinIn,
} from "react-icons/fa";

// Web3Forms Access Key
const WEB3FORMS_ACCESS_KEY = "a3612d73-4a94-4dc2-835c-6534579790b3";

const Contact = ({ darkMode }) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "sending") return;

    setStatus("sending");

    try {
      const formData = new FormData(e.currentTarget);

      formData.set("access_key", WEB3FORMS_ACCESS_KEY);
      formData.set(
        "name",
        `${form.firstName.trim()} ${form.lastName.trim()}`
      );
      formData.set("email", form.email.trim());
      formData.set("subject", "New Message from Nazarbek's Portfolio");
      formData.set("from_name", "Nazarbek Portfolio");

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Message sending failed");
      }

      setStatus("success");

      setForm({
        firstName: "",
        lastName: "",
        email: "",
        message: "",
      });

      e.target.reset();

    } catch (error) {
      console.error("Contact form error:", error);
      setStatus("error");
    }
  };

  const cardStyle = {
    background: darkMode
      ? "linear-gradient(to right, #1f2937, #111827)"
      : "linear-gradient(to right, #ffffff, #f9fafb)",
    borderColor: darkMode ? "#374151" : "#e5e7eb",
  };

  const inputStyle = {
    backgroundColor: darkMode ? "#374151" : "#faede3",
    borderColor: darkMode ? "#4b5563" : "#d1d5db",
    color: darkMode ? "white" : "#1f2937",
  };

  const inputClass =
    "w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg border outline-none text-sm sm:text-base focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 transition-all";

  const titleColor = darkMode ? "white" : "#1f2937";
  const textColor = darkMode ? "#d1d5db" : "#4b5563";

  const contactInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "nazarbekdev@gmail.com",
      link: "mailto:nazarbekdev@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+998-50-773-72-02",
      link: "tel:+998507737202",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Tashkent, Uzbekistan",
    },
  ];

  const socials = [
    {
      name: "GitHub",
      icon: FaGithub,
      link: "https://github.com/nazarbeksunnatov",
    },
    {
      name: "Telegram",
      icon: FaTelegramPlane,
      link: "https://t.me/sunnatov_nazarbek",
    },
    {
      name: "LinkedIn",
      icon: FaLinkedinIn,
      link: "https://linkedin.com/in/your-username",
    },
  ];

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Title */}
        <div
          className="text-center mb-8 sm:mb-10 md:mb-12"
          data-aos="fade-up"
        >
          <h2
            className="text-2xl sm:text-3xl md:text-4xl font-bold mb-2 sm:mb-3"
            style={{ color: titleColor }}
          >
            Get In{" "}
            <span
              style={{
                background: "linear-gradient(to right, #f97316, #f59e0b)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              Touch
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-10 items-start">

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            style={cardStyle}
            className="border rounded-xl p-4 sm:p-6 lg:p-8 shadow-lg"
            data-aos="fade-right"
          >
            {/* Honeypot: spam protection */}
            <input
              type="checkbox"
              name="botcheck"
              tabIndex="-1"
              autoComplete="off"
              className="hidden"
              style={{ display: "none" }}
            />

            {/* First Name & Last Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                value={form.firstName}
                onChange={handleChange}
                style={inputStyle}
                className={inputClass}
                autoComplete="given-name"
                maxLength={50}
                required
              />

              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                value={form.lastName}
                onChange={handleChange}
                style={inputStyle}
                className={inputClass}
                autoComplete="family-name"
                maxLength={50}
                required
              />
            </div>

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              style={inputStyle}
              className={`${inputClass} mb-3 sm:mb-4`}
              autoComplete="email"
              maxLength={100}
              required
            />

            {/* Message */}
            <textarea
              name="message"
              rows="5"
              placeholder="Your Message"
              value={form.message}
              onChange={handleChange}
              style={inputStyle}
              className={`${inputClass} mb-4 sm:mb-6 resize-none`}
              maxLength={3000}
              required
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full py-3 rounded-lg font-semibold text-white bg-linear-to-r from-orange-500 to-amber-500 hover:shadow-[0_0_30px_rgba(255,165,0,0.4)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "sending"
                ? "Sending..."
                : "Send Message"}
            </button>

            {/* Success Message */}
            {status === "success" && (
              <p
                className="mt-4 text-center text-green-500"
                role="status"
                aria-live="polite"
              >
                Thanks! Your message has been sent successfully.
              </p>
            )}

            {/* Error Message */}
            {status === "error" && (
              <p
                className="mt-4 text-center text-red-500"
                role="alert"
              >
                Something went wrong. Please try again.
              </p>
            )}
          </form>

          {/* Right Side */}
          <div className="space-y-6" data-aos="fade-left">

            {/* Contact Information */}
            <div
              style={cardStyle}
              className="border rounded-xl p-4 sm:p-6 lg:p-8 shadow-lg"
            >
              <h3
                className="text-xl sm:text-2xl font-bold mb-5"
                style={{ color: titleColor }}
              >
                Contact Information
              </h3>

              <div className="space-y-4">
                {contactInfo.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-start gap-4"
                  >
                    <div className="w-11 h-11 shrink-0 rounded-lg flex items-center justify-center bg-orange-500/10 text-orange-500">
                      <item.icon className="w-5 h-5" />
                    </div>

                    <div>
                      <p
                        className="font-semibold"
                        style={{ color: titleColor }}
                      >
                        {item.label}
                      </p>

                      {item.link ? (
                        <a
                          href={item.link}
                          className="text-orange-500 hover:underline break-all"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p style={{ color: textColor }}>
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div
              style={cardStyle}
              className="border rounded-xl p-4 sm:p-6 lg:p-8 shadow-lg"
            >
              <h3
                className="text-xl sm:text-2xl font-bold mb-5"
                style={{ color: titleColor }}
              >
                Connect With Me
              </h3>

              <div className="flex gap-4">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    style={{
                      backgroundColor: darkMode
                        ? "#374151"
                        : "#f3f4f6",
                      color: titleColor,
                    }}
                    className="w-12 h-12 rounded-full flex items-center justify-center hover:text-orange-500 hover:-translate-y-1 transition-all duration-300"
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
