import React from "react";
import ChatWidget from "../components/ChatWidget";
import "./Home.css";

function Home() {
  return (
    <div className="page">
      <h1>Welcome to Presidency GenAI Chatbot</h1>
      <p>
        This chatbot helps students, faculty, and staff get quick answers about 
        courses, exams, timetables, and campus information.
      </p>

      <div className="chat-widget-container">
        <ChatWidget />
      </div>
    </div>
  );
}

export default Home;
