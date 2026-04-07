import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/HomePage.css";

function HomePage() {
  const navigate = useNavigate();
  const [showVideo, setShowVideo] = useState(false);

  const handleStartAnalyzing = () => {
    navigate("/analyzer");
  };

  return (
    <div className="home-page">
      {/* Demo Video Modal */}
      {showVideo && (
        <div className="video-modal-overlay" onClick={() => setShowVideo(false)}>
          <div className="video-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setShowVideo(false)}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="video-container">
              <video
                width="100%"
                height="100%"
                controls
                autoPlay
                playsInline
                className="demo-video-player"
              >
                <source src="/demo-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      )}
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="ai-badge">
            <span className="badge-icon">🪄</span> AI-Powered Hiring
          </div>
          <h1 className="hero-title">
            Sort Resumes with<br />
            <span className="gradient-text">Intelligent Precision</span>
          </h1>
          <p className="hero-description">
            Paste your job description and candidate resumes. Our AI analyzes,
            scores, and ranks each candidate — saving hours of manual
            screening.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={handleStartAnalyzing}>
              Start Analyzing <span className="btn-arrow">→</span>
            </button>
            <button className="btn-secondary" onClick={() => setShowVideo(true)}>
              Watch Demo
            </button>
          </div>
        </div>

        <div className="scroll-hint">
          <span>Scroll to explore</span>
          <div className="chevron-down">⌄</div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <div className="section-header">
          <h2>How It Works</h2>
          <p className="section-subtitle">
            Three simple steps to find your ideal candidate
          </p>
        </div>
        <div className="steps-grid">
          <div className="step-card">
            <div className="step-number">01</div>
            <div className="step-icon-box">⚙️</div>
            <h3>Define Requirements</h3>
            <p>Paste your job description with skills, experience, and qualifications needed.</p>
          </div>
          <div className="step-card">
            <div className="step-number">02</div>
            <div className="step-icon-box">📄</div>
            <h3>Add Resumes</h3>
            <p>Paste candidate resumes — add as many as you need for comparison.</p>
          </div>
          <div className="step-card">
            <div className="step-number">03</div>
            <div className="step-icon-box">📊</div>
            <h3>Get Rankings</h3>
            <p>Receive AI-scored rankings with detailed strengths and gap analysis.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stats-container">
          <div className="stat-item">
            <div className="stat-value">95%</div>
            <div className="stat-label">Accuracy</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">10x</div>
            <div className="stat-label">Faster Screening</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">500+</div>
            <div className="stat-label">Companies</div>
          </div>
          <div className="stat-item">
            <div className="stat-value">1M+</div>
            <div className="stat-label">Resumes Analyzed</div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-card">
          <span className="cta-icon-large">👥</span>
          <h2>Ready to Hire Smarter?</h2>
          <p>Stop spending hours reading resumes. Let AI find your best candidates instantly.</p>
          <button className="btn-primary" onClick={handleStartAnalyzing} style={{ margin: '0 auto' }}>
            Try the Analyzer Now <span className="btn-arrow">→</span>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <Link to="/home" className="footer-logo">ResumeAI</Link>
          <p className="copyright">© 2026 ResumeAI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
