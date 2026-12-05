


import html from "../assets/html.png";
import css from "../assets/css.png";
import javascript from "../assets/js.png";
import tailwind from "../assets/tw.png";
import react from "../assets/react.png";
import vite from "../assets/vite.png";
import typescript from "../assets/ts.png";
import nextjs from "../assets/next.jpg";
import ai from "../assets/ai.png";

const skills = [
  {
    name: "HTML",
    icon: html,
    level: 95,
    color: "from-amber-500 to-emerald-500",
  },
  {
    name: "CSS",
    icon: css,
    level: 90,
    color: "from-[#1572B6] to-[#33A9DC]",
  },
  {
    name: "JavaScript",
    icon: javascript,
    level: 88,
    color: "from-[#F7DF1E] to-[#E8C500]",
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
    level: 90,
    color: "from-[#06B6D4] to-[#38BDF8]",
  },
  {
    name: "React",
    icon: react,
    level: 80,
    color: "from-[#61DAFB] to-[#00A8D6]",
  },
  {
    name: "Vite",
    icon: vite,
    level: 75,
    color: "from-[#BD34FE] to-[#41D1FF]",
  },
  {
    name: "TypeScript",
    icon: typescript,
    level: 85,
    color: "from-[#3178C6] to-[#4B9BE8]",
  },
  {
    name: "Next.js",
    icon: nextjs,
    level: 80,
    color: "from-slate-200 to-slate-500",
  },
  {
    name: "AI Tools",
    icon: ai,
    level: 80,
    color: "from-[#8B5CF6] to-[#EC4899]",
  },
];

const Skills = ({ darkMode }) => {
  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const descriptionColor = darkMode ? "text-gray-300" : "text-gray-600";
  const cardBackground = darkMode
    ? "linear-gradient(to bottom right, #1f2937, #111827)"
    : "linear-gradient(to bottom right, #ffffff, #f3f4f6)";

  return (
    <section
      id="skills"
      style={{
        background: darkMode ? "#0d182e" : "#f9fafb",
      }}
      className="relative overflow-hidden py-20 lg:py-24"
    >
      <div className="container mx-auto px-5 sm:px-6">
        {/* Heading */}
        <div
          className="text-center mb-12 lg:mb-16"
          data-aos="fade-up"
        >
          <h2
            className={`text-3xl sm:text-4xl font-bold mb-4 ${titleColor}`}
          >
            My
            <span className="ml-2 text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-amber-500">
              Skills
            </span>
          </h2>

          <p
            className={`text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed ${descriptionColor}`}
          >
            Technologies I use to build clean, responsive, and user-friendly
            web interfaces.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              data-aos="fade-up"
              data-aos-delay={100 + index * 70}
              className="h-full"
            >
              <div
                style={{
                  background: cardBackground,
                  borderColor: darkMode ? "#374151" : "#e5e7eb",
                }}
                className="h-full p-5 sm:p-6 rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.15)] group"
              >
                {/* Icon and Name */}
                <div className="flex items-center gap-4 mb-6">
                  <div
                    style={{
                      background: darkMode
                        ? "linear-gradient(to bottom right, #374151, #1f2937)"
                        : "linear-gradient(to bottom right, #f3f4f6, #e5e7eb)",
                    }}
                    className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-xl p-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                  >
                    <img
                      src={skill.icon}
                      alt={`${skill.name} icon`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <h3
                    className={`text-xl sm:text-2xl font-bold ${titleColor}`}
                  >
                    {skill.name}
                  </h3>
                </div>

                {/* Proficiency */}
                <div className="flex justify-between items-center mb-2">
                  <span className={descriptionColor}>
                    Proficiency
                  </span>

                  <span className="font-bold text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-amber-500">
                    {skill.level}%
                  </span>
                </div>

                {/* Progress Bar */}
                <div
                  className="w-full h-3 rounded-full overflow-hidden"
                  style={{
                    backgroundColor: darkMode ? "#374151" : "#e5e7eb",
                  }}
                >
                  <div
                    className={`h-full rounded-full bg-linear-to-r ${skill.color} transition-all duration-1000 ease-out`}
                    style={{
                      width: `${skill.level}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
