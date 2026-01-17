const extractTextFromPDF = require("../utils/extractText");
const extractCandidateInfo = require("../utils/aiSkillExtractor");
const jobRoles = require("../models/JobRole");

/**
 * Normalize skill names to handle variations like:
 * React vs React js
 * Nodejs vs Node.js
 * Mongo DB vs MongoDB
 */
const normalizeSkill = (skill) => {
    return skill
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/\./g, "")
        .replace(/-/g, "");
};

const uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No resume uploaded" });
        }

        const { jobRole } = req.body;

        if (!jobRole || !jobRoles[jobRole]) {
            return res.status(400).json({ message: "Invalid or missing job role" });
        }

        // 1️⃣ Extract resume text
        const resumeText = await extractTextFromPDF(req.file.path);

        // 2️⃣ AI extraction (name + skills)
        const { name, skills } = await extractCandidateInfo(resumeText);

        const requiredSkills = jobRoles[jobRole];

        // 3️⃣ Normalize extracted skills
        const normalizedExtracted = skills.map((skill) => ({
            original: skill,
            normalized: normalizeSkill(skill),
        }));

        // 4️⃣ Normalize required skills
        const normalizedRequired = requiredSkills.map((skill) => ({
            original: skill,
            normalized: normalizeSkill(skill),
        }));

        // 5️⃣ Match skills (FIXED LOGIC)
        const matchedSkills = normalizedRequired
            .filter((reqSkill) =>
                normalizedExtracted.some((extSkill) =>
                    extSkill.normalized.includes(reqSkill.normalized)
                )
            )
            .map((skill) => skill.original);

        const missingSkills = normalizedRequired
            .filter(
                (reqSkill) =>
                    !normalizedExtracted.some((extSkill) =>
                        extSkill.normalized.includes(reqSkill.normalized)
                    )
            )
            .map((skill) => skill.original);

        // 6️⃣ Match percentage
        const matchPercentage = Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );

        // 7️⃣ Final response
        res.status(200).json({
            message: "Resume analyzed successfully",
            candidateName: name,
            jobRole,
            matchPercentage,
            matchedSkills,
            missingSkills,
        });

    } catch (error) {
        console.error("Resume Analysis Error:", error.message);
        res.status(500).json({ message: "Resume analysis failed" });
    }
};

module.exports = { uploadResume };
