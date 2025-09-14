import React from "react";
import { FaQuestionCircle, FaRegLightbulb, FaBook, FaCalendarAlt, FaClipboardList, FaUniversity } from "react-icons/fa";
import "./Help.css";

function Help() {
  return (
    <div className="help-page">
      <h1><FaQuestionCircle className="icon" /> Help & FAQs</h1>
      <p className="intro">
        Here are some common questions you can ask the <strong>Presidency GenAI Chatbot</strong>.
        The bot is available 24/7 to guide students, faculty, and staff.
      </p>

      <div className="faq-list">
        <div className="faq-item">
          <FaCalendarAlt className="faq-icon" />
          <div>
            <h3>Timetable</h3>
            <p>“What is my class schedule?”</p>
          </div>
        </div>

        <div className="faq-item">
          <FaClipboardList className="faq-icon" />
          <div>
            <h3>Exams</h3>
            <p>“When is the MCA semester exam?”</p>
          </div>
        </div>

        <div className="faq-item">
          <FaBook className="faq-icon" />
          <div>
            <h3>Courses</h3>
            <p>“List available elective subjects.”</p>
          </div>
        </div>

        <div className="faq-item">
          <FaUniversity className="faq-icon" />
          <div>
            <h3>Campus</h3>
            <p>“Where is the library located?”</p>
          </div>
        </div>
      </div>

      <div className="tip">
        <FaRegLightbulb className="icon" />
        <p>
          💡 Tip: Just type your question in the chatbox on the <b>Home Page</b> and get instant answers!
        </p>
      </div>
    </div>
  );
}

export default Help;
