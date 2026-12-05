


import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";

import project1 from "../assets/project1.jpg";
import project2 from "../assets/project2.png";
import project3 from "../assets/project3.jpg";
import project4 from "../assets/project4.jpg";

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    desc: "A modern online shopping platform where users can explore products, browse categories, and enjoy a smooth shopping experience.",
    image: project1,
    tags: ["React", "Tailwind CSS", "JavaScript"],
    github: "#",
    demo: "#",
  },
  {
    id: 2,
    title: "Notion Clone",
    desc: "A productivity and note-taking application inspired by Notion, designed to help users organize their notes and manage information.",
    image: project2,
    tags: ["React", "TypeScript", "Tailwind CSS"],
    github: "#",
    demo: "#",
  },
  {
    id: 3,
    title: "Learning Center",
    desc: "An educational platform that provides a simple way to explore courses, discover learning opportunities, and access educational content.",
    image: project3,
    tags: ["React", "JavaScript", "CSS"],
    github: "#",
    demo: "#",
  },
  {
    id: 4,
    title: "Movie Website",
    desc: "A movie discovery website where users can explore movies, view details, and find information about their favorite films.",
    image: project4,
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "#",
    demo: "#",
  },
];

const Projects = ({ darkMode }) => {
  const titleColor = darkMode ? "text-white" : "text-gray-900";
  const descriptionColor = darkMode ? "text-gray-300" : "text-gray-600";

  return (
    <section
      id="projects"
      style={{
        backgroundColor: darkMode ? "#0d182e" : "#f9fafb",
      }}
      className="relative py-20 lg:py-24 overflow-hidden"
    >
      <div className="container mx-auto px-5 sm:px-6">

        {/* Heading */}
        <div
          className="text-center mb-12 lg:mb-16"
          data-aos="fade-up"
        >
          <h2 className={`text-3xl sm:text-4xl font-bold mb-4 ${titleColor}`}>
            My{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-amber-500">
              Projects
            </span>
          </h2>

          <p className={`max-w-2xl mx-auto text-sm sm:text-base leading-relaxed ${descriptionColor}`}>
            A selection of projects that showcase my frontend development skills and practical experience.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 mb-12">
          {projects.map((project, index) => (
            <div
              key={project.id}
              data-aos="fade-up"
              data-aos-delay={100 + index * 70}
              style={{
                background: darkMode
                  ? "linear-gradient(to bottom right, #1f2937, #111827)"
                  : "linear-gradient(to bottom right, #ffffff, #f9fafb)",
                borderColor: darkMode ? "#374151" : "#e5e7eb",
              }}
              className="group flex flex-col h-full rounded-2xl border overflow-hidden transition-all duration-300 hover:border-orange-500/50 hover:shadow-[0_0_30px_rgba(249,115,22,0.12)]"
            >

              {/* Project Image */}
              <div className="h-48 sm:h-44 lg:h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Project Content */}
              <div className="flex flex-col flex-1 p-5">

                <h3 className={`text-lg font-bold mb-2 ${titleColor}`}>
                  {project.title}
                </h3>

                <p className={`text-sm leading-relaxed mb-4 ${descriptionColor}`}>
                  {project.desc}
                </p>

                {/* Project Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                        color: darkMode ? "#e5e7eb" : "#374151",
                      }}
                      className="px-3 py-1 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-3 mt-auto">

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      backgroundColor: darkMode ? "#374151" : "#f3f4f6",
                      color: darkMode ? "white" : "#374151",
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg hover:opacity-80 transition-all"
                  >
                    <FaGithub className="text-base" />
                    <span>Code</span>
                  </a>

                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      background: "linear-gradient(to right, #f97316, #f59e0b)",
                    }}
                    className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-medium text-white rounded-lg hover:shadow-lg hover:shadow-orange-500/25 hover:opacity-90 transition-all"
                  >
                    <FaExternalLinkAlt className="text-sm" />
                    <span>Demo</span>
                  </a>

                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
