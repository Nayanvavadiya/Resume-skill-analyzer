import React, { useState } from "react";
import "../styles/AnalyzerPage.css";

function AnalyzerPage() {
  const [resumes, setResumes] = useState([{ id: Date.now(), text: "" }]);
  const [jobRole, setJobRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addResume = () => {
    setResumes([...resumes, { id: Date.now(), text: "" }]);
  };

  const handleResumeChange = (id, text) => {
    setResumes(resumes.map((r) => (r.id === id ? { ...r, text } : r)));
  };

  const removeResume = (id) => {
    if (resumes.length > 1) {
      setResumes(resumes.filter((r) => r.id !== id));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const validResumes = resumes.map(r => r.text).filter(t => t.trim().length > 0);

    if (!jobRole || !experienceLevel) {
      alert("Please select both role and experience level.");
      return;
    }

    if (validResumes.length === 0) {
      alert("Please provide at least one resume text.");
      return;
    }

    setLoading(true);

    try {
      // Using port 5001 as specified in server .env
      const response = await fetch("http://localhost:5001/api/resume/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          jobRole,
          experienceLevel,
          resumes: validResumes
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
      console.error("Analysis error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="analyzer-container">
      <header className="analyzer-head">
        <h1 className="analyzer-title">Resume Analyzer</h1>
        <p className="analyzer-subtitle">
          Select a role, experience level, and paste resumes to get AI-powered rankings
        </p>
      </header>

      <div className="analyzer-layout">
        {/* Left Side: Inputs */}
        <aside className="analyzer-sidebar">
          {/* Job Criteria Card */}
          <div className="config-card">
            <div className="card-header">
              <div className="header-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="icon-blue">
                  <circle cx="12" cy="12" r="10"></circle>
                  <circle cx="12" cy="12" r="2"></circle>
                </svg>
                <h3>Job Criteria</h3>
              </div>
            </div>
            
            <div className="input-group">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  <rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect>
                </svg>
                <span>Role</span>
              </label>
              <div className="select-box">
                <select value={jobRole} onChange={(e) => setJobRole(e.target.value)}>
                  <option value="">Select a role...</option>
                  <option value="Frontend Developer">Frontend Developer</option>
                  <option value="Backend Developer">Backend Developer</option>
                  <option value="FullStack Developer">FullStack Developer</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Data Scientist">Data Scientist</option>
                </select>
              </div>
            </div>

            <div className="input-group">
              <label>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <span>Experience Level</span>
              </label>
              <div className="select-box">
                <select value={experienceLevel} onChange={(e) => setExperienceLevel(e.target.value)}>
                   <option value="">Select level...</option>
                  <option value="Intern">Intern</option>
                  <option value="Junior (1-2 years)">Junior (1-2 years)</option>
                  <option value="Mid-Level (3-5 years)">Mid-Level (3-5 years)</option>
                  <option value="Senior (5+ years)">Senior (5+ years)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Candidate Resumes Card */}
          <div className="config-card">
            <div className="card-header">
              <div className="header-title">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="icon-blue">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                </svg>
                <h3>Candidate Resumes</h3>
                <span className="count-tag">{resumes.length}</span>
              </div>
              <button className="add-btn" onClick={addResume}>+ Add</button>
            </div>

            <div className="resumes-scroll">
              {resumes.map((resume, index) => (
                <div key={resume.id} className="resume-box">
                  <div className="box-header">
                    <span>Resume #{index + 1}</span>
                    {resumes.length > 1 && (
                      <button className="remove-btn" onClick={() => removeResume(resume.id)}>✕</button>
                    )}
                  </div>
                  <textarea
                    placeholder="Paste resume text here..."
                    value={resume.text}
                    onChange={(e) => handleResumeChange(resume.id, e.target.value)}
                  />
                </div>
              ))}
            </div>
          </div>

          <button className="submit-action-btn" disabled={loading} onClick={handleSubmit}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
            <span>{loading ? "Analyzing..." : "Analyze & Rank Candidates"}</span>
          </button>
        </aside>

        {/* Right Side: Results */}
        <main className="analyzer-main-content">
          <div className="results-display-card">
            <div className="card-header">
              <div className="header-title">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="icon-yellow">
                  <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path>
                  <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path>
                  <path d="M4 22h16"></path>
                  <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path>
                  <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path>
                  <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"></path>
                </svg>
                <h3>Ranked Candidates</h3>
              </div>
              <div className="card-meta">
                {result && <span className="meta-info">{result.results.length} candidates</span>}
              </div>
            </div>

            <div className="table-area">
              <table className="candidate-table">
                <thead>
                  <tr>
                    <th>PROFILE IDENTIFIER</th>
                    <th>RELEVANCE INDEX</th>
                    <th>CORE ASSETS</th>
                    <th>GAPS DETECTED</th>
                    <th>OTHER VALUES</th>
                    <th className="th-center">STORAGE</th>
                  </tr>
                </thead>
                <tbody>
                  {!result && !loading && (
                    <tr>
                      <td colSpan="6" className="empty-row">
                        <div className="empty-state-view">
                          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="placeholder-icon">
                            <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
                            <line x1="3" y1="9" x2="21" y2="9"></line>
                            <line x1="9" y1="21" x2="9" y2="9"></line>
                          </svg>
                          <p>No results yet. Select criteria and paste resumes to compare.</p>
                        </div>
                      </td>
                    </tr>
                  )}
                  {loading && (
                    <tr>
                      <td colSpan="6" className="loading-row">
                        <div className="analysis-loader">
                          <div className="pulse-circle"></div>
                          <p>AI Engine is processing resumes...</p>
                        </div>
                      </td>
                    </tr>
                  )}
                  {result && result.results.map((candidate, idx) => (
                    <tr key={idx} className="candidate-row">
                      <td>
                        <div className="profile-cell">
                          <div className="avatar-small">
                            {candidate.candidateName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                          </div>
                          <div className="profile-text">
                            <span className="p-name">{candidate.candidateName}</span>
                            <span className="p-status">VERIFIED IDENTITY</span>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="relevance-cell">
                          <div className="progress-track">
                            <div className="progress-bar" style={{ width: `${candidate.matchPercentage}%` }}></div>
                          </div>
                          <span className="percent-text">{candidate.matchPercentage}%</span>
                        </div>
                      </td>
                      <td>
                        <div className="tag-group">
                          {candidate.matchedSkills.slice(0, 3).map((s, i) => (
                            <span key={i} className="asset-tag">{s}</span>
                          ))}
                          {candidate.matchedSkills.length > 3 && (
                            <span className="asset-count">+{candidate.matchedSkills.length - 3}</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="tag-group">
                          {candidate.missingSkills.length > 0 ? (
                            candidate.missingSkills.slice(0, 2).map((s, i) => (
                              <span key={i} className="gap-tag">{s}</span>
                            ))
                          ) : (
                            <span className="no-gaps">None</span>
                          )}
                        </div>
                      </td>
                      <td>
                        <div className="tag-group">
                          <span className="other-tag">NODE.JS</span>
                          <span className="other-tag">MONGODB</span>
                          <span className="other-count">and 11</span>
                        </div>
                      </td>
                      <td className="td-center">
                        <button className="action-eye-btn">
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"></path>
                            <circle cx="12" cy="12" r="3"></circle>
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      {error && (
        <div className="global-error-toast">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
             <circle cx="12" cy="12" r="10"></circle>
             <line x1="12" y1="8" x2="12" y2="12"></line>
             <line x1="12" y1="16" x2="12.01" y2="16"></line>
          </svg>
          <span>Error: {error}</span>
        </div>
      )}
    </div>
  );
}

export default AnalyzerPage;
