import React, { useState, useRef } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "../styles/VerifyOTP.css";

function VerifyOTP() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  // Creating Array of Refs properly for React hooks rules
  const inputRef0 = useRef(null);
  const inputRef1 = useRef(null);
  const inputRef2 = useRef(null);
  const inputRef3 = useRef(null);
  const inputRef4 = useRef(null);
  const inputRef5 = useRef(null);
  const inputRefs = [inputRef0, inputRef1, inputRef2, inputRef3, inputRef4, inputRef5];

  const navigate = useNavigate();
  const location = useLocation();

  const userEmail = location.state?.email || "j***@example.com";

  const handleChange = (index, value) => {
    // Only allow numbers
    if (value && !/^\d+$/.test(value)) return;

    const newOtp = [...otp];
    // Only take the last character entered
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs[index + 1].current.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Handle backspace to focus previous input
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs[index - 1].current.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const code = otp.join("");
    if (code.length < 6) {
      setError("Please enter the full 6-digit code.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("http://localhost:5000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: userEmail,
          otp: code,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Verification failed");
      }

      // Successful verification
      // Store user data in localStorage for ProtectedRoute
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="verify-otp-container">
      {/* Left Hero Section */}
      <section className="verify-hero">
        <div className="hero-top">
          <div className="brand">
            <div className="brand-icon-wrapper blue-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
              </svg>
            </div>
            <span className="brand-text">ResumeAI</span>
          </div>
        </div>

        <div className="hero-main-content">
          <div className="shield-icon-wrapper">
            <div className="shield-glass">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="M9 12l2 2 4-4"></path>
              </svg>
            </div>
          </div>

          <h1 className="hero-headline">
            Secure<br />
            <span className="green-highlight">verification.</span>
          </h1>

          <p className="hero-description">
            We've sent a one-time verification code to your email. Enter it below to confirm your identity and access your account.
          </p>

          <ul className="feature-list">
            <li>
              <span className="bullet-icon">
                <span className="inner-dot"></span>
              </span>
              256-bit encrypted transmission
            </li>
            <li>
              <span className="bullet-icon">
                <span className="inner-dot"></span>
              </span>
              Code expires in 10 minutes
            </li>
            <li>
              <span className="bullet-icon">
                <span className="inner-dot"></span>
              </span>
              Resend available after 60 seconds
            </li>
          </ul>
        </div>

        <div className="hero-bottom">
          <p className="footer-cr">© 2026 ResumeAI. All rights reserved.</p>
        </div>
      </section>

      {/* Right Form Section */}
      <section className="verify-form-section">
        <div className="form-card-otp">
          <header className="form-header">
            <h2 className="form-title">Verify your email</h2>
            <p className="form-subtitle">
              We sent a 6-digit code to <span className="email-highlight">{userEmail}</span>
            </p>
          </header>

          <form className="otp-form" onSubmit={handleSubmit}>
            <div className="otp-inputs-grid">
              <div className="otp-subset">
                {otp.slice(0, 3).map((digit, i) => (
                  <input
                    key={i}
                    ref={inputRefs[i]}
                    type="text"
                    maxLength="1"
                    className="otp-digit-input"
                    value={digit}
                    onChange={(e) => handleChange(i, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i, e)}
                  />
                ))}
              </div>
              <div className="otp-subset">
                {otp.slice(3, 6).map((digit, i) => (
                  <input
                    key={i + 3}
                    ref={inputRefs[i + 3]}
                    type="text"
                    maxLength="1"
                    className="otp-digit-input"
                    value={digit}
                    onChange={(e) => handleChange(i + 3, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(i + 3, e)}
                  />
                ))}
              </div>
            </div>

            {error && (
              <div className="otp-error-msg">{error}</div>
            )}

            <button className="verify-continue-btn" type="submit" disabled={loading}>
              <span>{loading ? "Verifying..." : "Verify & Continue"}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>

          <footer className="verify-footer">
            <p>Didn't receive the code? <button type="button" className="text-link-btn">Resend code</button></p>
            <p>Wrong email? <Link to="/login" className="text-link-btn">Go back</Link></p>
          </footer>
        </div>
      </section>
    </div>
  );
}

export default VerifyOTP;
