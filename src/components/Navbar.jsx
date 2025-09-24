import React, { useState } from "react";
import { Menu, X, Linkedin, Mail } from "lucide-react";
import { SiLeetcode, SiHackerrank, SiGithub } from "react-icons/si"; // Added GitHub

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = ["home", "about", "work", "contact"];

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-black">Saksham</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <ul className="flex space-x-6">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  className="text-black hover:text-gray-600 transition-colors duration-200"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Icons */}
          <div className="flex space-x-4 ml-6">
            <a
              href="https://www.linkedin.com/in/sakshamlanjewar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:text-blue-800 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:sakshamlanjewar01@gmail.com"
              className="text-red-600 hover:text-red-700 transition-colors"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://leetcode.com/u/SakshamLanjewar126/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-500 hover:text-orange-600 transition-colors"
            >
              <SiLeetcode size={20} />
            </a>
            <a
              href="https://www.hackerrank.com/profile/sakshamlanjewar2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 transition-colors"
            >
              <SiHackerrank size={20} />
            </a>
            <a
              href="https://github.com/SakshamLanjewar126"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:text-black transition-colors"
            >
              <SiGithub size={20} />
            </a>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-black"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md flex flex-col items-center space-y-4 py-6">
          <ul className="flex flex-col items-center space-y-4">
            {navItems.map((item) => (
              <li key={item}>
                <a
                  href={`#${item}`}
                  onClick={() => setMenuOpen(false)}
                  className="block text-lg text-black hover:text-gray-600 transition-colors duration-200"
                >
                  {item.charAt(0).toUpperCase() + item.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          {/* Social Icons in Mobile Menu */}
          <div className="flex space-x-4 mt-4">
            <a
              href="https://www.linkedin.com/in/sakshamlanjewar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 hover:text-blue-800 transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href="mailto:sakshamlanjewar01@gmail.com"
              className="text-red-600 hover:text-red-700 transition-colors"
            >
              <Mail size={20} />
            </a>
            <a
              href="https://leetcode.com/u/SakshamLanjewar126/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-orange-500 hover:text-orange-600 transition-colors"
            >
              <SiLeetcode size={20} />
            </a>
            <a
              href="https://www.hackerrank.com/profile/sakshamlanjewar2"
              target="_blank"
              rel="noopener noreferrer"
              className="text-green-600 hover:text-green-700 transition-colors"
            >
              <SiHackerrank size={20} />
            </a>
            <a
              href="https://github.com/sakshamlanjewar01"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-800 hover:text-black transition-colors"
            >
              <SiGithub size={20} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
