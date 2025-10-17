import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Help from "./pages/Help";
import Contact from "./pages/Contact";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import EventPage from "./pages/EventPage";
import CoursePage from "./pages/CoursePage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => setIsLoggedIn(true);
  const handleLogout = () => setIsLoggedIn(false);

  return (
    <Router>
      {/* Only show navbar after login */}
      {isLoggedIn && <Navbar isLoggedIn={isLoggedIn} handleLogout={handleLogout} />}

      <main className="main-content">
        <Routes>
          {/* If not logged in, redirect everything to login/signup page */}
          {!isLoggedIn ? (
            <>
              <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
              <Route path="/signup" element={<SignUpPage onSignup={handleLogin} />} />
              <Route path="*" element={<Navigate to="/login" />} />
            </>
          ) : (
            <>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/help" element={<Help />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/events" element={<EventPage />} />
              <Route path="/courses" element={<CoursePage />} />
              <Route path="/login" element={<Navigate to="/" />} />
              <Route path="/signup" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </main>

      {isLoggedIn && <Footer />}
    </Router>
  );
}

export default App;
