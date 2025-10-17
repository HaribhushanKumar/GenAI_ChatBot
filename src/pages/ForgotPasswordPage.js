import React, { useState } from "react";
import "./ForgotPasswordPage.css";

function ForgotPasswordPage() {
  const [step, setStep] = useState(1); // Step 1: Email, Step 2: OTP, Step 3: Reset password
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Simulated OTP for demo
  const demoOtp = "123456";

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    alert(`OTP sent to ${email} (demo: 123456)`);
    setStep(2);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (otp === demoOtp) {
      alert("OTP verified successfully!");
      setStep(3);
    } else {
      alert("Invalid OTP! Please try again.");
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    console.log("Password reset for:", email);
    alert("Password reset successful!");
    setStep(1);
    setEmail("");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
  };

  return (
    <div className="forgot-password-container">
      <div className="forgot-password-card">
        <div className="forgot-password-title">Forgot Password</div>

        {/* Step 1: Enter Email */}
        {step === 1 && (
          <form className="forgot-password-form" onSubmit={handleEmailSubmit}>
            <div className="form-group">
              <span className="form-icon">📧</span>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit">Send OTP</button>
          </form>
        )}

        {/* Step 2: Enter OTP */}
        {step === 2 && (
          <form className="forgot-password-form" onSubmit={handleOtpSubmit}>
            <div className="form-group">
              <span className="form-icon">🔢</span>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                required
              />
            </div>
            <button type="submit">Verify OTP</button>
          </form>
        )}

        {/* Step 3: Reset Password */}
        {step === 3 && (
          <form className="forgot-password-form" onSubmit={handlePasswordSubmit}>
            <div className="form-group">
              <span className="form-icon">🔒</span>
              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <span className="form-icon">🔒</span>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit">Reset Password</button>
          </form>
        )}

        <div className="links">
          <a href="/login">Back to Login</a>
          <a href="/signup">Sign Up</a>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;
