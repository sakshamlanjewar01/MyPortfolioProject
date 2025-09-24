import React, { useState } from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail, MessageCircle } from "lucide-react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:sakshamlanjewar01@gmail.com?subject=Message from ${
      formData.name
    }&body=${encodeURIComponent(formData.message)}%0D%0A%0D%0AFrom: ${
      formData.name
    } (${formData.email})`;
    window.location.href = mailtoLink;
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 min-h-screen flex flex-col justify-center items-center bg-gray-50 p-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-2xl w-full"
      >
        <h2 className="text-4xl font-bold text-white mb-6 text-center">
          Contact Me
        </h2>
        <p className="text-white mb-8 text-center">
          Have a question or want to work together? Reach out via message or
          directly through my contacts below!
        </p>

        {/* Contact Info */}
        <div className="text-white flex flex-col md:flex-row justify-center items-center gap-6 mb-8">
          <a
            href="https://www.linkedin.com/in/YOUR_LINKEDIN_PROFILE"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-blue-600 transition"
          >
            <Linkedin color="#0A66C2" size={24} /> LinkedIn
          </a>
          <a
            href="mailto:sakshamlanjewar01@gmail.com"
            className="flex items-center gap-2 hover:text-red-600 transition"
          >
            <Mail color="#D44638" size={24} /> Email
          </a>
          <a
            href="https://wa.me/9359379523"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 hover:text-green-600 transition"
          >
            <MessageCircle color="#25D366" size={24} /> WhatsApp
          </a>
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-md"
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
            className="border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-black"
          ></textarea>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="bg-black text-white py-3 rounded-xl font-semibold mt-2 hover:bg-gray-800 transition"
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

export default Contact;
