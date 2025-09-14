import React from "react";
import { FaRobot, FaUniversity, FaLock, FaUsers } from "react-icons/fa";
import "./About.css";

function About() {
  return (
    <div className="about-page">
      <h1>About This Project</h1>
      <p className="intro">
        The <strong>GenAI Chatbot for Presidency University</strong> is a smart
        conversational agent built to assist <em>students, faculty, and staff</em> 
        with academic and administrative queries.  
        It combines the power of <b>Generative AI, FastAPI, React.js, and LangChain</b> 
        to provide instant, accurate, and secure responses.
      </p>

      <div className="about-highlights">
        <div className="highlight">
          <FaRobot className="icon" />
          <h3>AI-Powered Assistance</h3>
          <p>
            Uses advanced NLP and machine learning models to understand queries
            and generate human-like responses in real time.
          </p>
        </div>

        <div className="highlight">
          <FaUniversity className="icon" />
          <h3>Campus Information</h3>
          <p>
            Provides details on courses, timetables, examinations, events, and
            university facilities in one place.
          </p>
        </div>

        <div className="highlight">
          <FaUsers className="icon" />
          <h3>For Everyone</h3>
          <p>
            Designed to support students, faculty, and staff by reducing workload 
            and improving communication.
          </p>
        </div>

        <div className="highlight">
          <FaLock className="icon" />
          <h3>Secure & Scalable</h3>
          <p>
            Ensures user privacy, data security, and scalability to handle large 
            volumes of queries reliably.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;
