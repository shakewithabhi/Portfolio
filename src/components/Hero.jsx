import React from "react";
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";
import { ReactTyped } from "react-typed";

const Hero = () => {
  return (
    <section className="w-full min-h-screen flex flex-col md:flex-row items-center justify-center px-6 md:px-12 py-10 bg-gradient-to-r from-blue-100 to-white">
      
      <div className="flex gap-16 flex-col mt-12 md:flex-row items-center md:items-start justify-between md:justify-between md:space-x-10 w-full max-w-6xl">

        {/* Left Content */}
        <motion.div
          className="flex flex-col items-center md:items-start gap-5 max-w-sm md:max-w-md text-center md:text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Hi, I'm <span className="text-blue-600">Abhishek Singh</span> 👋
          </motion.h1>

          <motion.h2
            className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-700"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <ReactTyped
              strings={[
                "Fullstack Developer 💻",
                "React Enthusiast ⚛️",
                "MERN Stack Builder 🚀",
                "Problem Solver 🔑",
              ]}
              typeSpeed={60}
              backSpeed={40}
              backDelay={1500}
              loop
            />
          </motion.h2>

          <motion.p
            className="text-base sm:text-lg text-gray-600"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            I design and build modern, responsive, and interactive websites. Passionate about turning ideas into reality through code.
          </motion.p>

          {/* Buttons */}
          <motion.div
            className="flex flex-wrap gap-3 justify-center md:justify-start"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <a
              href="#projects"
              className="px-5 py-3 bg-blue-600 text-white rounded-lg shadow-lg hover:bg-blue-700 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-5 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
            >
              Contact Me
            </a>
            <motion.a
              href="/Abhishek_Singh_Resume.pdf"
              download="Abhishek_Singh_Resume.pdf"
              className="relative px-5 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg shadow-lg flex items-center gap-2 overflow-hidden"
              initial={{ scale: 1 }}
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <FaDownload className="animate-bounce" />
              Resume
              <span className="absolute inset-0 rounded-lg bg-white/20 blur-xl animate-pulse"></span>
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            className="flex gap-5 text-2xl text-gray-600 mt-4 justify-center md:justify-start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
          >
            <a href="https://github.com/" target="_blank" rel="noreferrer">
              <FaGithub className="hover:text-blue-600 transition" />
            </a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
              <FaLinkedin className="hover:text-blue-600 transition" />
            </a>
            <a href="https://twitter.com/" target="_blank" rel="noreferrer">
              <FaTwitter className="hover:text-blue-600 transition" />
            </a>
          </motion.div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="flex-shrink-0 md:mt-0"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          <img
            src="/profile.png"
            alt="Profile"
            className="w-52 sm:w-52 md:w-96 rounded shadow-xl"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
