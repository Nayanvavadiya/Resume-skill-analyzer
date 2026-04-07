import React from "react";
import { Link, useLocation } from "react-router-dom";
import "../styles/Navigation.css";

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/home" className="nav-logo">
          <div className="logo-icon-wrapper">
            <span className="logo-icon">🧠</span>
          </div>
          ResumeAI
        </Link>
        <div className="nav-links-wrapper">
          <ul className="nav-menu">
            <li className="nav-item">
              <Link to="/home" className={`nav-link ${location.pathname === "/home" ? "active" : ""}`}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/analyzer" className={`nav-link ${location.pathname === "/analyzer" ? "active" : ""}`}>
                Analyzer
              </Link>
            </li>
          </ul>
        </div>
        <div className="nav-actions">
          <Link to="/analyzer" className="btn-get-started">
            Get Started <span className="arrow-icon">›</span>
          </Link>
          <Link to="/" className="btn-sign-in">
            <span className="sign-in-icon"></span> Sign Out
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navigation;
