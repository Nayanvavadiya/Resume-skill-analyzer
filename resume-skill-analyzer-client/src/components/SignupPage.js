import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/SignupPage.css";

function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullname,
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Registration failed");
      }

      // Successful registration, navigate to verify-otp
      navigate("/verify-otp", { state: { email: formData.email } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-container">
      {/* Left Sidebar */}
      <section className="signup-hero">
        <div className="hero-top">
          <div className="brand">
            <div className="brand-icon-wrapper blue-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="M9.5 15.5L12 13l2.5 2.5"></path>
                <path d="M12 13V9"></path>
              </svg>
            </div>
            <span className="brand-text">ResumeAI</span>
          </div>
        </div>

        <div className="hero-main-content">
          <h1 className="hero-headline">
            Start screening<br />
            <span className="green-highlight">in minutes.</span>
          </h1>
          <p className="hero-description">
            Join thousands of recruiters using AI to find the perfect candidates — no more sifting through stacks of resumes manually.
          </p>

          <ul className="feature-list">
            <li>
              <span className="bullet-icon">
                <span className="inner-dot"></span>
              </span>
              AI-powered relevance scoring
            </li>
            <li>
              <span className="bullet-icon">
                <span className="inner-dot"></span>
              </span>
              Skill gap detection & analysis
            </li>
            <li>
              <span className="bullet-icon">
                <span className="inner-dot"></span>
              </span>
              Batch resume processing
            </li>
          </ul>
        </div>

        <div className="hero-bottom">
          <p className="footer-cr">© 2026 ResumeAI. All rights reserved.</p>
        </div>
      </section>

      {/* Right Form Section */}
      <section className="signup-form-section">
        <div className="form-card-wide">
          <header className="form-header">
            <h2 className="form-title">Create your account</h2>
            <p className="form-subtitle">Get started with your free account today</p>
          </header>

          <div className="social-login-grid">
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#EA4335">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.9 3.06-1.92 4.08-1.2 1.2-3.08 2.52-6.52 2.52-5.4 0-9.72-4.44-9.72-10s4.32-10 9.72-10c3.12 0 5.4 1.28 7.08 3.04l2.32-2.32C19.16 1.44 16.08 0 12.48 0 5.88 0 .48 5.4.48 12s5.4 12 12 12c3.6 0 6.24-1.2 8.4-3.48 2.24-2.24 2.84-5.44 2.84-8.04 0-.64-.04-1.24-.12-1.84h-11.12z" />
              </svg>
              <span>Google</span>
            </button>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              <span>GitHub</span>
            </button>
          </div>

          <div className="divider">
            <span className="divider-text">OR CONTINUE WITH EMAIL</span>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label" htmlFor="fullname">Full name</label>
              <div className="input-wrapper-clean">
                <input
                  id="fullname"
                  type="text"
                  placeholder="John Doe"
                  required
                  value={formData.fullname}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="email">Email address</label>
              <div className="input-wrapper-clean">
                <input
                  id="email"
                  type="email"
                  placeholder="name@company.com"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="input-group">
              <label className="input-label" htmlFor="password">Password</label>
              <div className="input-wrapper-clean">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  required
                  minLength="8"
                  value={formData.password}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {showPassword ? (
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                    ) : (
                      <>
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"></path>
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"></path>
                        <path d="M6.61 6.61A13.52 13.52 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"></path>
                        <line x1="2" y1="2" x2="22" y2="22"></line>
                      </>
                    )}
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
              </div>
            </div>

            <div className="terms-container">
              <label className="checkbox-label terms-label">
                <input type="checkbox" className="custom-checkbox" required />
                <span>
                  I agree to the <Link to="#">Terms of Service</Link> and <Link to="#">Privacy Policy</Link>
                </span>
              </label>
            </div>

            {error && (
              <div style={{ color: '#ef4444', fontSize: '0.9rem', marginBottom: '1rem', textAlign: 'center' }}>
                {error}
              </div>
            )}

            <button className="signup-submit-btn" type="submit" disabled={loading}>
              <span>{loading ? "Creating Account..." : "Create Account"}</span>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>
          </form>

          <p className="login-prompt">
            Already have an account? <Link to="/login" className="login-link">Sign in</Link>
          </p>
        </div>
      </section>
    </div>
  );
}

export default SignupPage;
