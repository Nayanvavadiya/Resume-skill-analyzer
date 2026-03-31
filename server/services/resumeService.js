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

        if (typeof resumeTextOrObject === 'object') {
            // Dummy data path
            name = resumeTextOrObject.name;
            extractedSkills = resumeTextOrObject.skills;
        } else {
            // Live AI path (to be implemented/integrated)
            const extractCandidateInfo = require("../utils/aiSkillExtractor");
            const result = await extractCandidateInfo(resumeTextOrObject);
            name = result.name;
            extractedSkills = result.skills;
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
            experienceLevel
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
