import React from "react";
import { motion } from "framer-motion";

const skills = [
  "React.js",
  "JavaScript",
  "Power BI",
  "HTML",
  "CSS",
  "TailwindCSS",
  "Spring Boot",
  "MySQL",
  "PostgreSQL",
  "Java",
  "Python",
];

const education = [
  {
    degree: "MCA AI & ML",
    institute: "Ramdeobaba University Nagpur | 2024 - 2026",
    cgpa: "8.93 (current)",
    year: "",
  },

  {
    degree: "BCA",
    institute: "Rashtrasant Tukdoji Maharaj University Nagpur | 2021 - 2024",
    cgpa: "6.7",
    year: "",
  },
  {
    degree: "HSC",
    institute: "Rashtrasant Tukdoji Maharaj University Nagpur | 2021",
    cgpa: "7.20%",
    year: "",
  },
];

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col gap-16 justify-center items-center bg-gray-100 p-6"
    >
      {/* Skills Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-5xl w-full mb-20"
      >
        <h2 className="text-4xl font-bold text-black mb-10 text-center">
          Skills
        </h2>

        {/* Marquee Motion */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-18"
            animate={{ x: ["0%", "-90%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration:15,
              ease: "linear",
            }}
          >
            {skills.concat(skills).map((skill, index) => (
              <div
                key={index}
                className="text-center px-6 py-6 min-w-40  bg-gray-900 text-white font-semibold rounded-xl shadow-lg cursor-pointer"
              >
                {skill}
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Education Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="max-w-5xl w-full"
      >
        <h2 className="text-4xl font-bold text-black mb-8 text-center">
          Education
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition"
            >
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {edu.degree}
              </h3>
              <p className="text-gray-700 mb-1">{edu.institute}</p>
              <p className="text-gray-700 mb-1">{edu.cgpa}</p>
              <p className="text-gray-500">{edu.year}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default About;
