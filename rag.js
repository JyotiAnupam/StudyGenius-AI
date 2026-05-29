// rag.js - Complete RAG System with Google Gemini (Free)
const { GoogleGenerativeAI } = require('@google/generative-ai');
const fs = require('fs');
const pdfParse = require('pdf-parse');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Store all user content
let userContent = {};

// Extract text from PDF
async function extractTextFromPDF(filePath) {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdfParse(dataBuffer);
    return data.text;
}

// Extract text from TXT
async function extractTextFromTXT(filePath) {
    return fs.readFileSync(filePath, 'utf8');
}

// Add content to RAG (store user's notes)
async function addContentToRAG(userId, text, fileName, fileType) {
    try {
        // Split text into chunks
        const chunks = splitTextIntoChunks(text, 500);
        
        // Initialize user if not exists
        if (!userContent[userId]) {
            userContent[userId] = {
                documents: [],
                allText: ''
            };
        }
        
        // Store document
        userContent[userId].documents.push({
            id: Date.now(),
            name: fileName,
            type: fileType,
            content: text,
            chunks: chunks,
            timestamp: new Date().toISOString()
        });
        
        // Update all text
        userContent[userId].allText = userContent[userId].documents.map(d => d.content).join('\n\n');
        
        return {
            success: true,
            chunksAdded: chunks.length,
            contentId: userContent[userId].documents.length - 1,
            message: `Added "${fileName}" to knowledge base`
        };
    } catch (error) {
        console.error('RAG add error:', error);
        return { success: false, error: error.message };
    }
}

// Generate Flashcards using Gemini
async function generateFlashcardsFromContent(userId, numCards = 8) {
    try {
        const content = userContent[userId];
        if (!content || content.documents.length === 0) {
            return { success: false, flashcards: [], message: "No content uploaded yet" };
        }
        
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        
        const prompt = `Based on the following study material, generate ${numCards} flashcards.

STUDY MATERIAL:
${content.allText.substring(0, 3000)}

Instructions:
- Create question-answer pairs that test UNDERSTANDING
- Cover the MOST IMPORTANT concepts
- Return as JSON array: [{"question": "...", "answer": "..."}]

ONLY return the JSON array. No other text.`;

        const result = await model.generateContent(prompt);
        const response = result.response.text();
        
        // Clean the response
        let cleanResponse = response.replace(/```json/g, '').replace(/```/g, '').trim();
        const flashcards = JSON.parse(cleanResponse);
        
        return { success: true, flashcards: flashcards.slice(0, numCards) };
    } catch (error) {
        console.error('Flashcard error:', error);
        return { success: false, flashcards: [], error: error.message };
    }
}

// Generate Quiz using Gemini
async function generateQuizFromContent(userId, numQuestions = 10) {
    try {
        const content = userContent[userId];
        if (!content || content.documents.length === 0) {
            return { success: false, quiz: null, message: "No content uploaded yet" };
        }
        
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        
        const prompt = `Based on the following study material, create a quiz with ${numQuestions} questions.

STUDY MATERIAL:
${content.allText.substring(0, 3000)}

Requirements:
- Mix of: Multiple Choice (60%), True/False (20%), Fill in Blanks (20%)
- Each question must have an explanation
- Return as JSON with this structure:
{
    "title": "Quiz Title",
    "questions": [
        {
            "type": "mcq",
            "question": "Question text",
            "options": ["A", "B", "C", "D"],
            "correctAnswer": "A",
            "explanation": "Why this answer is correct"
        }
    ]
}

ONLY return JSON. No other text.`;

        const result = await model.generateContent(prompt);
        const response = result.response.text();
        const cleanResponse = response.replace(/```json/g, '').replace(/```/g, '').trim();
        const quiz = JSON.parse(cleanResponse);
        
        return { success: true, quiz: quiz };
    } catch (error) {
        console.error('Quiz error:', error);
        return { success: false, quiz: null, error: error.message };
    }
}

// Generate Summary using Gemini
async function generateSummaryFromContent(userId, level = 'detailed') {
    try {
        const content = userContent[userId];
        if (!content || content.documents.length === 0) {
            return { success: false, summary: null, message: "No content uploaded yet" };
        }
        
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        
        const levelInstructions = {
            brief: "Create a VERY SHORT summary (2-3 sentences only)",
            detailed: "Create a DETAILED summary covering all key points",
            exam: "Create EXAM-FOCUSED summary highlighting important concepts"
        };
        
        const prompt = `${levelInstructions[level]}

STUDY MATERIAL:
${content.allText.substring(0, 4000)}

Generate summary:`;

        const result = await model.generateContent(prompt);
        const summary = result.response.text();
        
        return { success: true, summary: summary, level: level };
    } catch (error) {
        console.error('Summary error:', error);
        return { success: false, summary: null, error: error.message };
    }
}

// Ask Question (RAG) using Gemini
async function askQuestionFromContent(userId, question) {
    try {
        const content = userContent[userId];
        if (!content || content.documents.length === 0) {
            return { success: false, answer: "No content uploaded yet. Please upload notes first." };
        }
        
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });
        
        const prompt = `You are a study assistant. Answer based ONLY on the following context from user's notes.

CONTEXT:
${content.allText.substring(0, 8000)}

QUESTION: ${question}

INSTRUCTIONS:
- Answer ONLY based on the context above
- If answer is not in context, say "I don't have information about that in your notes"
- Be helpful and educational

Answer:`;

        const result = await model.generateContent(prompt);
        const answer = result.response.text();
        
        return { success: true, answer: answer };
    } catch (error) {
        console.error('Ask error:', error);
        return { success: false, answer: "Error processing question", error: error.message };
    }
}

// Get all user content
async function getUserContent(userId) {
    const content = userContent[userId];
    if (!content || content.documents.length === 0) {
        return { success: true, contents: [] };
    }
    
    const contents = content.documents.map((doc, index) => ({
        id: index,
        name: doc.name,
        type: doc.type,
        chunks: doc.chunks.length,
        timestamp: doc.timestamp
    }));
    
    return { success: true, contents: contents };
}

// Delete content
async function deleteContent(userId, contentId) {
    if (userContent[userId] && userContent[userId].documents[contentId]) {
        userContent[userId].documents.splice(contentId, 1);
        userContent[userId].allText = userContent[userId].documents.map(d => d.content).join('\n\n');
        return { success: true, message: "Content deleted" };
    }
    return { success: false, message: "Content not found" };
}

// Helper: Split text into chunks
function splitTextIntoChunks(text, chunkSize) {
    const chunks = [];
    for (let i = 0; i < text.length; i += chunkSize) {
        chunks.push(text.substring(i, i + chunkSize));
    }
    return chunks;
}

module.exports = {
    addContentToRAG,
    generateFlashcardsFromContent,
    generateQuizFromContent,
    generateSummaryFromContent,
    askQuestionFromContent,
    getUserContent,
    deleteContent,
    extractTextFromPDF,
    extractTextFromTXT
};