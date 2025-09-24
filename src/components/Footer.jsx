import React from "react";
import { ArrowUp } from "lucide-react"; // for arrow icon
import { Link } from "react-scroll";

const Footer = () => {
  return (
    <footer className="relative bg-white text-center py-4 shadow-inner">
      <p className="text-sm text-gray-600">
        © {new Date().getFullYear()} Saksham | All Rights Reserved
      </p>

      {/* Back to Top Button */}
      <Link
        to="home" // ID of the Home section
        smooth={true} // smooth scrolling
        duration={500} // scroll duration in ms
        className="fixed bottom-6 right-6 bg-black text-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-gray-800 transition"
      >
        <ArrowUp size={20} />
      </Link>
    </footer>
  );
};

export default Footer;
