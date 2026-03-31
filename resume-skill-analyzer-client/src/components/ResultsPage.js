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
      <div className="results-header">
        <h1 className="results-title">Analysis Results</h1>
      </div>
      
      <div className="actions-bar">
        <button className="upload-more-btn" onClick={() => navigate("/analyzer")}>
          Upload More
        </button>
        <button className="upload-more-btn pdf-btn" onClick={handleDownloadPDF}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{marginRight: '6px', verticalAlign: 'text-bottom'}}>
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
                <th>Candidate Name</th>
                <th>Experience</th>
                <th>Match %</th>
                <th>Matched Skills</th>
                <th>Missing Skills</th>
                <th>Other Skills</th>
              </tr>
            </thead>
            <tbody>
              {resultsData.map((candidate, idx) => {
                let rankClass = "";
                if (idx === 0) rankClass = "rank-gold";
                else if (idx === 1) rankClass = "rank-silver";
                else if (idx === 2) rankClass = "rank-bronze";

                return (
                  <tr key={idx} className={`result-row ${rankClass}`}>
                    <td>
                      <span className="candidate-name-text">{candidate.candidateName}</span>
                    </td>
                    <td>
                      <span className="experience-text">
                        {candidate.experienceLevel || "0 years"}
                      </span>
                    </td>
                    <td>
                      <span className="match-percent-text">{candidate.matchPercentage}%</span>
                    </td>
                    <td>
                      <span className="skills-text matched">
                        {candidate.matchedSkills?.join(", ") || "None"}
                      </span>
                    </td>
                    <td>
                      <span className="skills-text missing">
                        {candidate.missingSkills?.length > 0 
                          ? candidate.missingSkills.join(", ") 
                          : "None"}
                      </span>
                    </td>
                    <td>
                      <span className="skills-text other">
                        {/* Using mock 'other skills' for demo purposes as original UI did */}
                        node.js, ui/ux principles, mongodb, git, github
                      </span>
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
