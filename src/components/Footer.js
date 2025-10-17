import React from "react";
import {
  FaLinkedin,
  FaGithub,
  FaPhoneAlt,
  FaEnvelope,
  FaUniversity,
} from "react-icons/fa";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        {/* Left Section */}
        <div className="footer-section about">
          <h3><FaUniversity /> Presidency University</h3>
          <p>
            GenAI Chatbot is a student project aimed at enhancing interactive
            learning using Artificial Intelligence and modern web technologies.
          </p>
        </div>

        {/* Middle Section */}
        <div className="footer-section contact">
          <h4>Contact</h4>
          <p><FaPhoneAlt /> +91 98765 43210</p>
          <p><FaEnvelope /> ranjan.kumar@example.com</p>
        </div>

        {/* Right Section */}
        <div className="footer-section social">
          <h4>Connect With Me</h4>
          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/haribhushan-kumar-850703326/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/HaribhushanKumar"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Presidency University | Developed by{" "}
          <strong>Ranjan Kumar</strong>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
