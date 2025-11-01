import React, { useState } from "react";
import { FaBars, FaTimes, FaHome, FaUser, FaEnvelope, FaBriefcase } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 
      w-[90%] md:w-[80%] z-50">
      
      <div className="flex justify-between items-center px-6 py-4 
        bg-white/20 backdrop-blur-md border border-white/30 
        rounded-xl shadow-lg">
        
        {/* Logo */}
        <div>
          <img src="/logo.png" alt="LOGO" className="h-10 w-auto" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 font-medium text-gray-800">
          <a href="/" className="relative group flex items-center gap-2">
            <FaHome className="text-blue-500" /> Home
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
          <a href="/about" className="relative group flex items-center gap-2">
            <FaUser className="text-blue-500" /> About
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
          <a href="/contact" className="relative group flex items-center gap-2">
            <FaEnvelope className="text-blue-500" /> Contact
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
          <a href="/portfolio" className="relative group flex items-center gap-2">
            <FaBriefcase className="text-blue-500" /> Portfolio
            <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 group-hover:w-full transition-all"></span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-2xl text-gray-800"
          onClick={toggleMenu}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden mt-3 bg-white/30 backdrop-blur-lg border border-white/20 shadow-lg rounded-xl">
          <ul className="flex flex-col items-center py-6 gap-6 font-medium text-gray-900">
            <li>
              <a href="/" className="flex items-center gap-2 hover:text-blue-500 transition" onClick={toggleMenu}>
                <FaHome /> Home
              </a>
            </li>
            <li>
              <a href="/about" className="flex items-center gap-2 hover:text-blue-500 transition" onClick={toggleMenu}>
                <FaUser /> About
              </a>
            </li>
            <li>
              <a href="/contact" className="flex items-center gap-2 hover:text-blue-500 transition" onClick={toggleMenu}>
                <FaEnvelope /> Contact
              </a>
            </li>
            <li>
              <a href="/portfolio" className="flex items-center gap-2 hover:text-blue-500 transition" onClick={toggleMenu}>
                <FaBriefcase /> Portfolio
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
