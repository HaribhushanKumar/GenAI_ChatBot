// src/pages/CoursePage.js
import React, { useState } from "react";
import "./CoursePage.css";

function CoursePage() {
  const [courses] = useState([
    {
      id: 1,
      title: "Full Stack Web Development",
      duration: "12 Weeks",
      level: "Beginner to Advanced",
      description:
        "Learn HTML, CSS, JavaScript, React, Node.js, and MongoDB with practical projects and deployment.",
    },
    {
      id: 2,
      title: "Machine Learning with Python",
      duration: "10 Weeks",
      level: "Intermediate",
      description:
        "Master supervised and unsupervised learning using scikit-learn, pandas, and matplotlib.",
    },
    {
      id: 3,
      title: "Data Structures & Algorithms",
      duration: "8 Weeks",
      level: "All Levels",
      description:
        "Build a solid foundation in problem solving and coding interviews using C++ and Python.",
    },
  ]);

  const handleEnroll = (courseTitle) => {
    alert(`Enrolled in: ${courseTitle}`);
  };

  return (
    <div className="course-container">
      <h2 className="course-title">Available Courses</h2>
      <div className="course-list">
        {courses.map((course) => (
          <div key={course.id} className="course-card">
            <h3>{course.title}</h3>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Level:</strong> {course.level}</p>
            <p>{course.description}</p>
            <button
              className="enroll-btn"
              onClick={() => handleEnroll(course.title)}
            >
              Enroll Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default CoursePage;
