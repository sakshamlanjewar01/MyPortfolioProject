import React from "react";
import MyPhoto from "../assets/myphoto.png";
import { Typewriter } from "react-simple-typewriter";

const ProfileCard = () => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 p-6"
    >
      <div className="max-w-7xl w-full bg-gray-800 rounded-2xl shadow-xl flex flex-col md:flex-row relative">
        {/* Left Section: Portrait with 3D effect */}
        <div className="md:w-1/2 flex justify-center items-center relative z-10">
          <img
            src={MyPhoto}
            alt="Profile"
            className="w-3/4 md:w-5/6 h-[110%] md:h-[120%] object-cover rounded-lg shadow-xl -translate-y-8 md:-translate-y-12"
          />
        </div>

        {/* Right Section: Content */}
        <div className="md:w-1/2 md:flex-1 p-2 flex flex-col justify-center relative z-20">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
            Hey I'm,
            <Typewriter
              words={["Saksham Lanjewar"]}
              loop={1}
              cursor
              cursorStyle="|"
              typeSpeed={100}
              deleteSpeed={50}
              delaySpeed={1000}
            />
          </h1>
          <h2 className="text-xl text-gray-300 mb-4">Student</h2>
          <p className="text-gray-400">
            Hi, I’m Saksham Lanjewar, a passionate React.js developer and data
            analyst. I enjoy creating responsive web applications and
            data-driven dashboards.
          </p>
        </div>
      </div>
    </section>
  );
};

export default ProfileCard;
