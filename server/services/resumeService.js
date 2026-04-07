const resumes = require("../data/resumeData");
const jobRoles = require("../models/JobRole");

/**
 * Service to handle resume-related operations.
 * Supports both dummy data and AI-based real-time analysis.
 */

const getDummyResumes = () => {
    return resumes;
};

const getDummyResumeById = (id) => {
    return resumes.find(r => r.id === parseInt(id));
};

const extractSkills = (resume) => {
    // If it's a dummy resume (object), just return the skills field
    if (typeof resume === 'object' && resume.skills) {
        return resume.skills;
    }
    // Future AI skill extraction logic goes here
    return [];
};

const normalizeSkill = (skill) => {
    return skill
        .toLowerCase()
        .replace(/\s+/g, "")
        .replace(/\./g, "")
        .replace(/-/g, "");
};

const analyzeResumeData = async (resumeTextOrObject, jobRole, experienceLevel) => {
    try {
        const requiredSkills = jobRoles[jobRole];
        if (!requiredSkills) {
            throw new Error("Invalid or missing job role");
        }

        let name, extractedSkills;
        let isFallback = false;

        if (typeof resumeTextOrObject === 'object' || process.env.USE_DUMMY_DATA === 'true') {
            // Dummy data path or forced dummy mode
            const dummySource = typeof resumeTextOrObject === 'object' ? resumeTextOrObject : resumes[Math.floor(Math.random() * resumes.length)];
            name = dummySource.name;
            extractedSkills = dummySource.skills;
            if (process.env.USE_DUMMY_DATA === 'true') isFallback = true;
        } else {
            try {
                // Live AI path
                const extractCandidateInfo = require("../utils/aiSkillExtractor");
                const result = await extractCandidateInfo(resumeTextOrObject);
                name = result.name;
                extractedSkills = result.skills;
            } catch (aiError) {
                console.error("AI Extraction failed, falling back to dummy data:", aiError.message);
                // Pick a random dummy resume as fallback
                const randomDummy = resumes[Math.floor(Math.random() * resumes.length)];
                name = randomDummy.name;
                extractedSkills = randomDummy.skills;
                isFallback = true;
            }
        }

        const normalizedExtracted = extractedSkills.map((skill) => ({
            original: skill,
            normalized: normalizeSkill(skill),
        }));

        const normalizedRequired = requiredSkills.map((skill) => ({
            original: skill,
            normalized: normalizeSkill(skill),
        }));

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

        const matchPercentage = Math.round(
            (matchedSkills.length / requiredSkills.length) * 100
        );

        return {
            candidateName: name || "Unknown Candidate",
            matchPercentage,
            matchedSkills,
            missingSkills,
            jobRole,
            experienceLevel,
            isFallback
        };
    } catch (error) {
        console.error("Analysis Service Error:", error.message);
        throw error;
    }
};

module.exports = {
    getDummyResumes,
    getDummyResumeById,
    extractSkills,
    analyzeResumeData,
    normalizeSkill
};
