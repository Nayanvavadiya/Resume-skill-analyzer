const OpenAI = require("openai");

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

async function extractCandidateInfo(resumeText) {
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

    const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
    });

    let content = response.choices[0].message.content.trim();

    // 🧹 CLEAN MARKDOWN IF PRESENT
    content = content
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

    return JSON.parse(content);
}

module.exports = extractCandidateInfo;