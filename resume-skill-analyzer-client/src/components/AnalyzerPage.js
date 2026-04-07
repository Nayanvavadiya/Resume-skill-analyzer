import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/AnalyzerPage.css";

function AnalyzerPage() {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [jobRole, setJobRole] = useState("");
  const [experienceLevel, setExperienceLevel] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleFileSelect = (e) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...filesArray]);
    }
    // Reset input value so re-selecting the same file works
    e.target.value = null;
  };

  const removeFile = (indexToRemove) => {
    setSelectedFiles((prev) => prev.filter((_, index) => index !== indexToRemove));
  };

  const OFFLINE_MODE = false; // Use real backend API

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!jobRole) {
      alert("Please select a job role.");
      return;
    }

    if (selectedFiles.length === 0) {
      alert("Please upload at least one resume file.");
      return;
    }

    setLoading(true);

    try {
      if (OFFLINE_MODE) {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Generate dummy results based on selected files
        const mockResults = selectedFiles.map((file, index) => {
          const matchPercentage = Math.max(15, 96 - (index * 12));
          return {
            id: index + 1,
            candidateName: file.name.replace(/\.[^/.]+$/, ""), // Use filename as candidate name
            matchPercentage: matchPercentage,
            matchedSkills: ["React", "JavaScript", "HTML", "CSS", "Node.js"].slice(0, Math.max(2, 5 - index)),
            missingSkills: index > 0 ? ["Python", "AWS", "Docker"].slice(0, index) : [],
            jobRole: jobRole
          };
        });

        // Ensure ranked order
        mockResults.sort((a, b) => b.matchPercentage - a.matchPercentage);

        const mockData = {
          message: "Analysis performed using offline dummy data",
          results: mockResults,
          mode: "offline"
        };

        navigate("/results", { state: { result: mockData } });
        return; // exit early, finally block will still reset loading
      }

      const formData = new FormData();
      formData.append("jobRole", jobRole);
      formData.append("experienceLevel", experienceLevel);
      selectedFiles.forEach((file) => {
        formData.append("resumes", file);
      });

      // Using port 5000 as specified in server .env
      const response = await fetch("http://localhost:5000/api/resume/analyze-files", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Analysis failed");
      }

      navigate("/results", { state: { result: data } });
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
          Select a role and upload resumes to get AI-powered rankings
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
                  <option value="Mobile Developer">Mobile Developer</option>
                  <option value="DevOps Engineer">DevOps Engineer</option>
                  <option value="QA Engineer">QA Engineer</option>
                  <option value="Data Scientist">Data Scientist</option>
                  <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                  <option value="Database Administrator">Database Administrator</option>
                  <option value="UI/UX Designer">UI/UX Designer</option>
                  <option value="Product Manager">Product Manager</option>
                  <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
                  <option value="Cloud Engineer">Cloud Engineer</option>
                </select>
              </div>
            </div>

            {/* Experience Level Field (Bypassed)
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
            */}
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
                <span className="count-tag">{selectedFiles.length}</span>
              </div>
            </div>

            <div className="resumes-upload-section">
              <div className="file-upload-container">
                <input
                  type="file"
                  className="file-input"
                  accept=".pdf,.doc,.docx"
                  multiple
                  onChange={handleFileSelect}
                />
                <div className="file-label-content">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                  </svg>
                  <span>Click or drag to upload resumes (PDF/DOC)</span>
                </div>
              </div>

              {selectedFiles.length > 0 && (
                <div className="selected-files-list">
                  {selectedFiles.map((file, index) => (
                    <div key={index} className="file-item-card">
                      <div className="file-info">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="icon-blue">
                          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                          <polyline points="14 2 14 8 20 8"></polyline>
                        </svg>
                        <span className="file-name">{file.name}</span>
                      </div>
                      <button className="remove-btn" onClick={() => removeFile(index)}>✕</button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <button className="submit-action-btn" disabled={loading} onClick={handleSubmit}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
            </svg>
            <span>{loading ? "Analyzing..." : "Analyze & Rank Candidates"}</span>
          </button>
        </aside>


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
