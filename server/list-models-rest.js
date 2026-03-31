const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });

async function listModelsRest() {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
        console.error("GEMINI_API_KEY is missing");
        return;
    }

    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        console.log("Full API Response:", JSON.stringify(data, null, 2));

        if (data.error) {
            console.error("API Error:", JSON.stringify(data.error, null, 2));
            return;
        }

        if (data.models) {
            console.log("Available models:");
            data.models.forEach(model => {
                console.log(`- ${model.name}`);
            });
        }
    } catch (error) {
        console.error("Fetch Error:", error.message);
    }
}

listModelsRest();
