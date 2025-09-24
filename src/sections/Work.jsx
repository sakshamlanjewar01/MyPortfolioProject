import React from "react";
import { motion } from "framer-motion";

const experience = [
  {
    role: "Developer Intern",
    company: "Info Origin Pvt. Ltd.",
    description:
      "I served as a Developer Intern at Info Origin Pvt. Ltd., where I developed responsive web applications using Angular and Tailwind CSS for frontned and  Spring Boot and MySQL for backend, integrated REST APIs, My focus was on delivering high-quality, maintainable code, creating reusable components, and ensuring seamless user experiences across devices.",
  },
];

const projects = [
  {
    title: "Portfolio Website",
    description: "Personal portfolio built with React & Tailwind.",
    link: "#",
  },
  {
    title: "Internship Management System",
    description: "Full-stack shopping app with React and Spring Boot",
    link: "#",
  },
  {
    title: "Amazon Sales Analys Dashboard ",
    description: "Interactive dashboard using Power BI.",
    link: "#",
  },
  {
    title: "Book Management System",
    description: "Book Management System using Spring Boot and PostgreSQL.",
    link: "#",
  },
];

const Work = () => {
  return (
    <section
      id="work"
      className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 p-6 md:p-12 flex items-center justify-center"
    >
      <div className="max-w-5xl w-full flex flex-col gap-16">
        {/* Experience Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full flex flex-col items-center"
        >
          <h2 className="text-4xl font-bold text-white mb-6 text-center">
            Experience
          </h2>
          <div className="flex flex-col gap-6 w-full">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition w-full"
              >
                <h3 className="text-2xl font-semibold text-black">
                  {exp.role}
                </h3>
                <p className="text-gray-700">{exp.company}</p>
                <p className="text-gray-700">{exp.description}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Projects Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full flex flex-col items-center"
        >
          <h2 className="text-4xl font-bold text-white mb-6 text-center">
            Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition w-full"
              >
                <h3 className="text-2xl font-semibold text-black mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-700 mb-4">{project.description}</p>
                <a
                  href={project.link}
                  className="text-blue-600 hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </a>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Work;
