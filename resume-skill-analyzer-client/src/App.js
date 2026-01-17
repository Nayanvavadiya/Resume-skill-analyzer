import React, { useState } from "react";
import "./App.css";

function App() {
  const [resume, setResume] = useState(null);
  const [jobRole, setJobRole] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!resume || !jobRole) {
      alert("Please upload resume and select job role");
      return;
    }

    const formData = new FormData();
    formData.append("resume", resume);
    formData.append("jobRole", jobRole);

    setLoading(true);

    const response = await fetch("http://localhost:5000/api/resume/upload", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();
    setResult(data);
    setLoading(false);
  };

  return (
    <div className="container">
      <h1>AI Resume Skill Analyzer</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="file"
          accept=".pdf"
          onChange={(e) => setResume(e.target.files[0])}
        />

        <select value={jobRole} onChange={(e) => setJobRole(e.target.value)}>
          <option value="">Select Job Role</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="MERN Developer">MERN Developer</option>
          <option value="Backend Developer">Backend Developer</option>
        </select>

        <button type="submit">
          {loading ? "Analyzing..." : "Analyze Resume"}
        </button>
      </form>

      {result && (
        <div className="result">
          <h2>Result</h2>
          <p><b>Candidate:</b> {result.candidateName}</p>
          <p><b>Job Role:</b> {result.jobRole}</p>
          <p><b>Match Percentage:</b> {result.matchPercentage}%</p>

          <h3>Matched Skills</h3>
          <ul>
            {result.matchedSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>

          <h3>Missing Skills</h3>
          <ul className="missing">
            {result.missingSkills.map((skill, index) => (
              <li key={index}>{skill}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default App;
