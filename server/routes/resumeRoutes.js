const express = require("express");
const router = express.Router();
const upload = require("../utils/multerConfig");
const { 
    analyzeText, 
    analyzeFiles, 
    getResumes, 
    extractSkillsFromResume 
} = require("../controllers/resumeController");

// Analysis routes
router.post("/analyze", analyzeText);
router.post("/analyze-files", upload.array("resumes"), analyzeFiles);

// New Dummy Data & Skill Extraction routes
router.get("/", getResumes);
router.get("/extract-skills/:id", extractSkillsFromResume);

module.exports = router;
