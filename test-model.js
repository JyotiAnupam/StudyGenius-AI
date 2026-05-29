const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config();

async function testModel(modelName) {
    console.log(`Testing model: ${modelName}`);
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: modelName });
    
    try {
        const result = await model.generateContent("Say 'Hello'");
        console.log(`✅ SUCCESS with ${modelName}`);
        console.log("Response:", result.response.text());
        return true;
    } catch (error) {
        console.log(`❌ FAILED with ${modelName}:`, error.message);
        return false;
    }
}

async function runTests() {
    console.log("Testing available models...\n");
    
    const models = [
        "gemini-pro",
        "gemini-1.5-pro",
        "gemini-1.5-flash",
        "gemini-2.0-flash-exp",
        "gemini-1.0-pro"
    ];
    
    let workingModel = null;
    
    for (const model of models) {
        const success = await testModel(model);
        if (success && !workingModel) {
            workingModel = model;
        }
    }
    
    if (workingModel) {
        console.log(`\n🎉 WORKING MODEL: ${workingModel}`);
        console.log(`Update rag.js to use: "${workingModel}"`);
    } else {
        console.log("\n❌ No working models found. Gemini API not available in your region.");
        console.log("Solution: Use Mock Data mode.");
    }
}

runTests();