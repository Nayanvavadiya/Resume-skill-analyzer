const { GoogleGenerativeAI } = require("@google/generative-ai");
const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

async function listModels() {
    if (!process.env.GEMINI_API_KEY) {
        console.error("GEMINI_API_KEY is missing");
        return;
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    try {
        const result = await genAI.listModels();
        console.log("Available models:");
        result.models.forEach(model => {
            console.log(`- ${model.name} (Methods: ${model.supportedMethods})`);
        });
    } catch (error) {
        console.error("Error listing models:", error.message);
    }
}

listModels();
