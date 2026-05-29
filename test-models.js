const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function listModels() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    try {
        const models = await genAI.listModels();
        console.log("Available models:");
        models.models.forEach(model => {
            console.log(`- ${model.name}`);
        });
    } catch (error) {
        console.error("Error:", error.message);
    }
}

listModels();