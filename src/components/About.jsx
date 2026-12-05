import { GraduationCap, Code2 } from "lucide-react";
import about from "../assets/about.jpg";

const stats = [
  { value: "2+", label: "Year of Learning" },
  { value: "5+", label: "Projects Built" },
  { value: "1+", label: "Year Internship" },
];

const education = [
  {
    icon: GraduationCap,
    title: "Tashkent State University of Economics",
    subtitle: "Management",
  },
  {
    icon: Code2,
    title: "Frontend Development",
    subtitle: "Learning and Building with Modern Technologies",
  },
];

const About = ({ darkMode }) => {
  const textColor = darkMode ? "text-gray-300" : "text-gray-700";
  const mutedColor = darkMode ? "text-gray-300" : "text-gray-600";
  const titleColor = darkMode ? "text-white" : "text-gray-900";

  const cardStyle = {
    background: darkMode
      ? "linear-gradient(to right, #1f2937, #111827)"
      : "linear-gradient(to right, #ffffff, #f9fafb)",
    borderColor: darkMode ? "#374151" : "#e5e7eb",
  };

  return (
    <section
      id="about"
      className="min-h-screen overflow-hidden flex items-center justify-center px-4 sm:px-6 py-20"
    >
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
        <div
          data-aos="fade-right"
          data-aos-delay="200"
          className="flex flex-col items-center lg:items-center"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold mb-6 sm:mb-8 text-transparent bg-linear-to-r from-orange-400 to-orange-600 bg-clip-text">
            About Me
          </h2>

          <figure className="w-72 sm:w-80 lg:w-96 aspect-square">
            <img
              src={about}
              alt="Nazarbek, frontend developer"
              loading="lazy"
              className="w-full h-full object-cover rounded-xl"
            />
          </figure>
        </div>

        <article
          data-aos="fade-left"
          data-aos-delay="200"
          className="text-center lg:text-left"
        >
          <div
            className={`text-sm sm:text-base lg:text-lg leading-relaxed bg-linear-to-r from-orange-900/10 to-orange-900/5 p-4 sm:p-6 rounded-xl sm:rounded-2xl backdrop-blur-sm mb-6 sm:mb-8 ${textColor}`}
          >
            <p>
              I'm currently studying Management at Tashkent State University of
              Economics. Alongside my university studies, I've been developing
              my skills in frontend development for more than 2 years. I
              believe in continuous learning, exploring new technologies, and
              improving myself both personally and professionally. My goal is
              to combine my knowledge of business and technology to create
              meaningful digital solutions.
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 text-left">
            {education.map((item) => (
              <li
                key={item.title}
                style={cardStyle}
                className="flex items-start gap-3 border rounded-xl p-3 sm:p-4 shadow-md"
              >
                <div className="w-10 h-10 shrink-0 rounded-lg flex items-center justify-center bg-orange-500/10 text-orange-500">
                  <item.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p
                    className={`font-semibold text-sm sm:text-base ${titleColor}`}
                  >
                    {item.title}
                  </p>
                  <p className={`text-xs sm:text-sm ${mutedColor}`}>
                    {item.subtitle}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8 mb-6 sm:mb-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-orange-400">
                  {stat.value}
                </div>
                <div
                  className={`text-xs sm:text-sm lg:text-base ${mutedColor}`}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

        </article>
      </div>
    </section>
  );
};

export default About;