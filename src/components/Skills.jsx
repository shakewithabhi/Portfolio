import React from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaDatabase,
} from "react-icons/fa";

const skills = [
  { name: "React", icon: <FaReact className="text-blue-500" /> },
  { name: "Node.js", icon: <FaNodeJs className="text-green-600" /> },
  { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" /> },
  { name: "HTML5", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
  { name: "MongoDB", icon: <FaDatabase className="text-green-500" /> },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-12 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold text-gray-900 mb-16">
          💡 My <span className="text-blue-600">Skills</span>
        </h2>

        {/* Skills Row */}
        <div className="flex flex-wrap justify-center gap-20">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center"
              animate={{ y: [0, -15, 0] }}
              transition={{
                repeat: Infinity,
                duration: 3,
                delay: index * 0.3, // stagger floating
              }}
            >
              <div className="text-7xl">{skill.icon}</div>
              <p className="mt-3 font-semibold text-gray-700 text-lg">
                {skill.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
