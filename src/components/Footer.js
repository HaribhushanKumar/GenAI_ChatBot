import React from "react";
import { FaLinkedin, FaGithub, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Presidency University | GenAI Chatbot</p>
      <p>Developed by <strong>Ranjan Kumar</strong></p>

      <div className="footer-links">
        <a 
          href="https://www.linkedin.com/in/haribhushan-kumar-850703326/"
          target="_blank" 
          rel="noopener noreferrer"
        >
          <FaLinkedin /> LinkedIn
        </a>
        <a 
          href="https://github.com/HaribhushanKumar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub /> GitHub
        </a>
        <a href="tel:+919693270000">
          <FaPhoneAlt /> +91 98765 43210
        </a>
        <a href="mailto:rpy6425@example.com">
          <FaEnvelope /> ranjan.kumar@example.com
        </a>
      </div>
    </footer>
  );
}

export default Footer;
