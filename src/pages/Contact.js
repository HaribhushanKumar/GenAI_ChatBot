import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaUniversity, FaUser } from "react-icons/fa";
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("✅ Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p className="intro">
        Have questions, suggestions, or need support?  
        Reach out to us through the following details or send a quick message using the form below.
      </p>

      {/* Contact Info */}
      <div className="contact-info">
        <div className="info-item">
          <FaEnvelope className="icon" />
          <p>Email: <a href="mailto:rpy6425@gmail.com">support@presidencyuniversity.in</a></p>
        </div>
        <div className="info-item">
          <FaPhoneAlt className="icon" />
          <p>Phone: <a href="tel:+919693275491">+91 9000000001</a></p>
        </div>
        <div className="info-item">
          <FaUniversity className="icon" />
          <p>Office: Presidency University, Bangalore</p>
        </div>
      </div>

      {/* Contact Form */}
      <div className="contact-form">
        <h2>Send us a Message</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <FaUser className="form-icon" />
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <FaEnvelope className="form-icon" />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <textarea
              name="message"
              placeholder="Your Message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
          </div>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
