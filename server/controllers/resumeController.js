const resumeService = require("../services/resumeService");
const extractTextFromPDF = require("../utils/extractText");

const analyzeText = async (req, res) => {
    try {
        const { resumes, jobRole, experienceLevel } = req.body;
        const useDummy = process.env.USE_DUMMY_DATA === "true";

        let resumesToAnalyze = [];

        if (useDummy) {
            // In dummy mode, use our 5 sample resumes regardless of input
            resumesToAnalyze = resumeService.getDummyResumes();
        } else {
            if (!resumes || !Array.isArray(resumes) || resumes.length === 0) {
                return res.status(400).json({ message: "No resumes provided" });
            }
            resumesToAnalyze = resumes;
        }

        if (!jobRole) {
            return res.status(400).json({ message: "Job role is required" });
        }

        const results = await Promise.all(
            resumesToAnalyze.map(async (resume, index) => {
                try {
                    // analyzeResumeData handles both string text and dummy objects
                    const analysis = await resumeService.analyzeResumeData(resume, jobRole, experienceLevel);
                    return {
                        id: index + 1,
                        ...analysis
                    };
                } catch (err) {
                    console.error(`Error analyzing resume #${index + 1}:`, err);
                    return {
                        id: index + 1,
                        candidateName: typeof resume === 'object' ? resume.name : `Candidate #${index + 1}`,
                        error: "Failed to analyze this resume",
                        matchPercentage: 0
                    };
                }
            })
        );

        const rankedResults = results.sort((a, b) => b.matchPercentage - a.matchPercentage);
        const anyFallback = results.some(r => r.isFallback);

        res.status(200).json({
            message: anyFallback 
                ? "Using fallback analysis (API unavailable)" 
                : (useDummy ? "Analysis performed using dummy data (Offline Mode)" : "Resumes analyzed and ranked successfully"),
            results: rankedResults,
            mode: anyFallback ? "fallback" : (useDummy ? "offline" : "live")
        });

    } catch (error) {
        console.error("Multi-Resume Analysis Error:", error.stack || error.message);
        res.status(500).json({ message: error.message || "Analysis failed" });
    }
};

const analyzeFiles = async (req, res) => {
    try {
        const { jobRole, experienceLevel } = req.body;
        const useDummy = process.env.USE_DUMMY_DATA === "true";

        if (useDummy) {
            // Redirect to analyzeText logic for dummy data
            return analyzeText(req, res);
        }

        const files = req.files;
        if (!files || !Array.isArray(files) || files.length === 0) {
            return res.status(400).json({ message: "No resume files provided" });
        }

        const results = await Promise.all(
            files.map(async (file, index) => {
                try {
                    const resumeText = await extractTextFromPDF(file.path);
                    const analysis = await resumeService.analyzeResumeData(resumeText, jobRole, experienceLevel);
                    return {
                        id: index + 1,
                        candidateName: analysis.candidateName || file.originalname,
                        fileUrl: `http://localhost:5000/uploads/${file.filename}`,
                        ...analysis
                    };
                } catch (err) {
                    console.error(`Error analyzing file ${file.originalname}:`, err);
                    return {
                        id: index + 1,
                        candidateName: file.originalname,
                        error: "Failed to analyze this resume file",
                        matchPercentage: 0
                    };
                }
            })
        );

        const rankedResults = results.sort((a, b) => b.matchPercentage - a.matchPercentage);
        const anyFallback = results.some(r => r.isFallback);

        res.status(200).json({
            message: anyFallback 
                ? "Using fallback analysis (API unavailable)" 
                : "Resume files analyzed and ranked successfully",
            results: rankedResults,
            mode: anyFallback ? "fallback" : "live"
        });

    } catch (error) {
        console.error("Multi-Resume File Analysis Error:", error.stack || error.message);
        res.status(500).json({ message: error.message || "Analysis failed" });
    }
};

const getResumes = (req, res) => {
    try {
        const dummyResumes = resumeService.getDummyResumes();
        res.status(200).json(dummyResumes);
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch dummy resumes" });
    }
};

const extractSkillsFromResume = (req, res) => {
    try {
        const { id } = req.params;
        const resume = resumeService.getDummyResumeById(id);
        
        if (!resume) {
            return res.status(404).json({ message: "Resume not found" });
        }

        const skills = resumeService.extractSkills(resume);
        res.status(200).json({
            candidateName: resume.name,
            skills: skills
        });
    } catch (error) {
        res.status(500).json({ message: "Skill extraction failed" });
    }
};

module.exports = { 
    analyzeText, 
    analyzeFiles, 
    getResumes, 
    extractSkillsFromResume 
};
