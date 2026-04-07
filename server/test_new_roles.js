const resumeService = require('./services/resumeService');
const jobRoles = require('./models/JobRole');

async function testRole(role) {
    console.log(`Testing role: ${role}`);
    try {
        // Use a dummy resume text that contains some skills from the new roles
        const resumeText = "Experienced professional with skills in Network Security, Penetration Testing, AWS, and Docker.";
        const result = await resumeService.analyzeResumeData(resumeText, role, "Senior");
        console.log(`Match Result for ${role}:`, JSON.stringify(result, null, 2));
    } catch (err) {
        console.error(`Error testing role ${role}:`, err.message);
    }
}

async function runTests() {
    process.env.USE_DUMMY_DATA = 'true'; // Force dummy mode for deterministic testing
    await testRole("Cybersecurity Analyst");
    await testRole("Cloud Engineer");
    await testRole("DevOps Engineer");
}

runTests();
