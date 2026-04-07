import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/LoginPage.css";

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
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
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed");
      }

      // Successful login
      localStorage.setItem("user", JSON.stringify(data));
      navigate("/home");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      {/* Left: Hero Section */}
      <section className="login-hero">
        <div className="hero-background">
          <div className="circle circle-1"></div>
          <div className="circle circle-2"></div>
          <div className="circle circle-3"></div>
        </div>

        <div className="hero-content">
          <div className="brand">
            <div className="brand-icon-wrapper">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                <path d="M9.5 15.5L12 13l2.5 2.5"></path>
                <path d="M12 13V9"></path>
              </svg>
            </div>
            <span className="brand-text">ResumeAI</span>
          </div>

          <div className="hero-main">
            <h1 className="hero-title">
              Screen resumes <span className="highlight">intelligently</span>
            </h1>
            <p className="hero-subtitle">
              AI-powered analysis that finds the perfect candidates in seconds, not hours.
            </p>
          </div>

          <div className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-value">95%</span>
                <span className="stat-label">Accuracy</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-value">10x</span>
                <span className="stat-label">Faster</span>
              </div>
            </div>
            <div className="stat-card">
              <div className="stat-icon-bg">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div className="stat-info">
                <span className="stat-value">500+</span>
                <span className="stat-label">Trusted by</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Right: Form Section */}
      <section className="login-form-section">
        <div className="form-card">
          <header className="form-header">
            <h2 className="form-title">Welcome back</h2>
            <p className="form-subtitle">Login to continue to your dashboard</p>
          </header>

          <div className="social-login">
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#EA4335">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.9 3.06-1.92 4.08-1.2 1.2-3.08 2.52-6.52 2.52-5.4 0-9.72-4.44-9.72-10s4.32-10 9.72-10c3.12 0 5.4 1.28 7.08 3.04l2.32-2.32C19.16 1.44 16.08 0 12.48 0 5.88 0 .48 5.4.48 12s5.4 12 12 12c3.6 0 6.24-1.2 8.4-3.48 2.24-2.24 2.84-5.44 2.84-8.04 0-.64-.04-1.24-.12-1.84h-11.12z" />
              </svg>
              <span>Google</span>
            </button>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.96.95-2.04 1.72-3.23 1.72-1.14 0-1.57-.7-2.92-.7-1.34 0-1.83.69-2.92.69-1.11 0-2.1-.73-3.04-1.68-1.87-1.92-3.2-5.54-3.2-8.38 0-4.08 2.65-6.22 5.17-6.22 1.11 0 2.16.48 2.85.48.69 0 1.88-.51 3.19-.51 1.24 0 2.57.43 3.51 1.34-3.15 1.78-2.61 5.92.38 7.23-1.04 2.62-2.24 5.33-3.79 6.03zm-4.14-16.71c0-1.12.59-2.21 1.48-3.11.89-.9 2.05-1.46 3.14-1.46.12 0 .23.01.32.02.13 1.22-.44 2.41-1.27 3.23-.83.82-2.05 1.46-3.34 1.46-.14 0-.25-.01-.33-.02v-.12z" />
              </svg>
              <span>Apple</span>
            </button>
          </div>

          <div className="divider">
            <span className="divider-text">OR CONTINUE WITH EMAIL</span>
          </div>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label" htmlFor="email">EMAIL</label>
              <div className="input-wrapper">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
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
              <div className="label-container">
                <label className="input-label" htmlFor="password">PASSWORD</label>
                <Link to="#" className="forgot-link">Forgot?</Link>
              </div>
              <div className="input-wrapper">
                <svg className="input-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  required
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

            <div className="remember-container">
              <label className="checkbox-label">
                <input type="checkbox" className="custom-checkbox" />
                <span>Keep me logged in</span>
              </label>
            </div>

            {error && (
              <div style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '1rem', textAlign: 'center', fontWeight: '500' }}>
                {error}
              </div>
            )}

            <button className="signin-btn" type="submit" disabled={loading}>
              <span>{loading ? "Logging in..." : "Login"}</span>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            <p className="signup-prompt">
              Don&apos;t have an account? <Link to="/signup" className="signup-link">Create account</Link>
            </p>
          </form>
        </div>
      </section>
    </div>
  );
}

export default LoginPage;
