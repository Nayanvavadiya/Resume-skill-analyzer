import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import html2pdf from "html2pdf.js";
import "../styles/ResultsPage.css";

function ResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleDownloadPDF = () => {
    const element = document.getElementById("results-content-to-pdf");
    const opt = {
      margin: 0.5,
      filename: `Resume_Analysis_${new Date().getTime()}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, backgroundColor: "#0f172a" },
      jsPDF: { unit: "in", format: "letter", orientation: "landscape" }
    };

    html2pdf().from(element).set(opt).save();
  };

  // If no data is present, route back to analyzer
  const resultsData = location.state?.result?.results;
  const isFallback = location.state?.result?.mode === "fallback";

  if (!resultsData) {
    return (
      <div className="results-container empty">
        <div className="empty-state-view">
          <p>No analysis data found.</p>
          <button className="upload-more-btn" onClick={() => navigate("/analyzer")}>
            Go Back to Analyzer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="results-container">
      {isFallback && (
        <div className="fallback-warning-banner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          <span>Using fallback analysis (API unavailable)</span>
        </div>
      )}
      <div className="results-header">
        <h1 className="results-title">Analysis Results</h1>
      </div>

      <div className="actions-bar">
        <button className="upload-more-btn" onClick={() => navigate("/analyzer")}>
          Upload More
        </button>
        <button className="upload-more-btn pdf-btn" onClick={handleDownloadPDF}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: '6px', verticalAlign: 'text-bottom' }}>
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="7 10 12 15 17 10"></polyline>
            <line x1="12" y1="15" x2="12" y2="3"></line>
          </svg>
          Download PDF
        </button>
      </div>

      <div className="results-card" id="results-content-to-pdf">
        <div className="table-wrapper">
          <table className="results-table">
            <thead>
              <tr>
                <th>Candidate</th>
                <th>Matching %</th>
                <th>Matched Skills</th>
                <th>Missing Skills</th>
                <th>Other Skills</th>
                <th className="storage-header">VIEW RESUME</th>
              </tr>
            </thead>
            <tbody>
              {resultsData.map((candidate, idx) => {
                let rankClass = "";
                let rankLabel = "";
                if (idx === 0) {
                  rankClass = "rank-gold";
                  rankLabel = "1st Candidate";
                } else if (idx === 1) {
                  rankClass = "rank-silver";
                  rankLabel = "2nd Candidate";
                } else if (idx === 2) {
                  rankClass = "rank-bronze";
                  rankLabel = "3rd Candidate";
                }

                const initials = candidate.candidateName
                  ? candidate.candidateName.split(" ").map(n => n[0]).join("").substring(0, 2).toUpperCase()
                  : "U";

                return (
                  <tr key={idx} className={`result-row ${rankClass}`}>
                    <td className="profile-column">
                      <div className="profile-cell">
                        <div className="avatar">
                          {rankLabel ? (idx + 1) : initials}
                        </div>
                        <div className="profile-info">
                          <span className="candidate-name-text">{candidate.candidateName}</span>
                          <div className="rank-ident-row">
                            {rankLabel && <span className={`rank-label ${rankClass}`}>{rankLabel}</span>}
                            <span className="verified-badge">VERIFIED IDENTITY</span>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="relevance-column">
                      <div className="relevance-wrapper">
                        <div className="progress-container">
                          <div
                            className="progress-fill"
                            style={{ width: `${candidate.matchPercentage}%` }}
                          ></div>
                        </div>
                        <span className="relevance-percent">{candidate.matchPercentage}%</span>
                      </div>
                    </td>
                    <td className="skills-column">
                      <div className="skills-tags">
                        {candidate.matchedSkills?.map((skill, i) => (
                          <span key={i} className="skill-tag asset">{skill}</span>
                        )) || <span className="no-skills">None</span>}
                      </div>
                    </td>
                    <td className="skills-column">
                      <div className="skills-tags">
                        {candidate.missingSkills?.length > 0 ? (
                          candidate.missingSkills.map((skill, i) => (
                            <span key={i} className="skill-tag gap">{skill}</span>
                          ))
                        ) : (
                          <span className="no-skills">None</span>
                        )}
                      </div>
                    </td>
                    <td className="skills-column">
                      <span className="other-skills-text">
                        node.js, ui/ux principles, mongodb, git, github
                      </span>
                    </td>
                    <td className="storage-column">
                      <button
                        className="view-resume-icon-btn"
                        title={candidate.fileUrl ? "View Resume" : "Resume not available"}
                        onClick={() => candidate.fileUrl && window.open(candidate.fileUrl, '_blank')}
                        disabled={!candidate.fileUrl}
                        style={{ opacity: candidate.fileUrl ? 1 : 0.5, cursor: candidate.fileUrl ? 'pointer' : 'default' }}
                      >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                          <circle cx="12" cy="12" r="3"></circle>
                        </svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default ResultsPage;
