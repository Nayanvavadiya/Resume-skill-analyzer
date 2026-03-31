async function testEndpoints() {
    try {
        const BASE_URL = 'http://localhost:5001/api/resume';

        console.log("--- Testing GET /api/resume/ (Dummy Resumes List) ---");
        const listRes = await fetch(`${BASE_URL}/`);
        const listData = await listRes.json();
        console.log("Status:", listRes.status);
        console.log("Resumes found:", listData.length);
        console.log("First Resume Name:", listData[0].name);

        console.log("\n--- Testing GET /api/resume/extract-skills/1 (Skill Extraction) ---");
        const skillRes = await fetch(`${BASE_URL}/api/resume/extract-skills/1`);
        // Wait, the route in resumeRoutes is /extract-skills/:id and it's mounted on /api/resume
        // So it should be /api/resume/extract-skills/1
        const skillResReal = await fetch(`${BASE_URL}/extract-skills/1`);
        const skillData = await skillResReal.json();
        console.log("Status:", skillResReal.status);
        console.log("Candidate:", skillData.candidateName);
        console.log("Skills:", skillData.skills);

        console.log("\n--- Testing POST /api/resume/analyze (Analysis in Dummy Mode) ---");
        const analyzeRes = await fetch(`${BASE_URL}/analyze`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                jobRole: "Software Engineer",
                experienceLevel: "Entry"
            })
        });
        const analyzeData = await analyzeRes.json();
        console.log("Status:", analyzeRes.status);
        console.log("Message:", analyzeData.message);
        console.log("Top Candidate:", analyzeData.results[0].candidateName);
        console.log("Match %:", analyzeData.results[0].matchPercentage);

    } catch (error) {
        console.error("Test Failed:", error.message);
    }
}

testEndpoints();
