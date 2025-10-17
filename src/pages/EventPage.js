// src/pages/EventPage.js
import React, { useState } from "react";
import "./EventPage.css";

function EventPage() {
  const [events] = useState([
    {
      id: 1,
      title: "AI Innovation Summit 2025",
      date: "November 5, 2025",
      location: "Bengaluru, India",
      description:
        "A gathering of AI professionals discussing the latest in Generative AI and machine learning.",
    },
    {
      id: 2,
      title: "Web Development Bootcamp",
      date: "December 12, 2025",
      location: "Online",
      description:
        "Hands-on full stack workshop covering React, Node.js, and MongoDB.",
    },
    {
      id: 3,
      title: "Hackathon 2025",
      date: "January 10, 2026",
      location: "Presidency University",
      description:
        "A 24-hour coding challenge to build innovative tech solutions for real-world problems.",
    },
  ]);

  return (
    <div className="event-container">
      <h2 className="event-title">Upcoming Events</h2>
      <div className="event-list">
        {events.map((event) => (
          <div key={event.id} className="event-card">
            <h3>{event.title}</h3>
            <p><strong>Date:</strong> {event.date}</p>
            <p><strong>Location:</strong> {event.location}</p>
            <p>{event.description}</p>
            <button className="event-btn">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventPage;
