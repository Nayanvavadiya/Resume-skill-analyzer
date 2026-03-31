const { GoogleGenerativeAI } = require("@google/generative-ai");
const jobRoles = require("../models/JobRole");

async function extractCandidateInfo(resumeText) {
    // If GEMINI API key is not provided, fall back to a simple heuristic
    if (!process.env.GEMINI_API_KEY) {
        console.warn("GEMINI_API_KEY not found — using fallback heuristic extractor.");

        const allSkills = new Set();
        Object.values(jobRoles).forEach((arr) => arr.forEach((s) => allSkills.add(s.toLowerCase())));

        const found = [];
        const text = resumeText.toLowerCase();
        allSkills.forEach((skill) => {
            const normalized = skill.replace(/\s+/g, "").replace(/\./g, "");
            if (text.includes(skill) || text.includes(normalized)) {
                found.push(skill);
            }
        });

        return {
            name: "Unknown",
            skills: Array.from(new Set(found)).map((s) => s),
        };
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    const prompt = `
From the resume text below:
1. Extract the candidate's full name.
2. Extract ONLY technical skills.

Return ONLY valid JSON.
Do NOT use markdown.
Do NOT use backticks.

JSON format:
{
  "name": "Candidate Name",
  "skills": ["skill1", "skill2"]
}

Resume Text:
${resumeText}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let content = response.text().trim();

    console.log("--- RAW AI RESPONSE START ---");
    console.log(content);
    console.log("--- RAW AI RESPONSE END ---");

    // 🧹 CLEAN MARKDOWN IF PRESENT
    content = content
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

    try {
        return JSON.parse(content);
    } catch (error) {
        console.error("Error parsing Gemini JSON output:", error.message);
        console.error("Content that failed parsing:", content);
        throw new Error("Failed to parse AI response as JSON");
    }
}

module.exports = extractCandidateInfo;
