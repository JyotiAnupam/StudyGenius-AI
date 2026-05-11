// server.js - CLEAN VERSION
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Mock data for testing
const mockFlashcards = [
    {
        question: "What is photosynthesis?",
        answer: "The process plants use to convert sunlight into energy."
    },
    {
        question: "Where does photosynthesis occur?",
        answer: "In the chloroplasts of plant cells."
    },
    {
        question: "What is the main output of photosynthesis?",
        answer: "Glucose (sugar) and oxygen."
    }
];

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: "AI Engine Running", 
        timestamp: new Date().toISOString()
    });
});

// Flashcard generator endpoint
app.post('/api/generate/flashcards', (req, res) => {
    console.log("Request received:", req.body);
    
    const { text, numCards = 2 } = req.body;
    
    // Return mock flashcards
    const flashcards = mockFlashcards.slice(0, numCards);
    
    res.json({
        success: true,
        flashcards: flashcards,
        message: "AI Engine working! Replace mock data with real OpenAI calls later."
    });
});

// Quiz generator endpoint
app.post('/api/generate/quiz', (req, res) => {
    console.log("Quiz request received:", req.body);
    
    const { text, numQuestions = 3 } = req.body;
    
    // Mock quiz data
    const mockQuiz = {
        title: "Generated Quiz - Python Basics",
        questions: [
            {
                type: "mcq",
                question: "What is Python known for?",
                options: ["A) Speed", "B) Simplicity and readability", "C) Complex syntax", "D) Low-level programming"],
                correctAnswer: "B",
                explanation: "Python is famous for its simple, readable syntax."
            },
            {
                type: "truefalse",
                question: "Python is a compiled language.",
                correctAnswer: "false",
                explanation: "Python is an interpreted language, not compiled."
            },
            {
                type: "fill",
                question: "Python uses _____ to define code blocks instead of braces.",
                correctAnswer: "indentation",
                explanation: "Python uses indentation (whitespace) to define code blocks."
            }
        ]
    };
    
    res.json({
        success: true,
        quiz: mockQuiz,
        message: "Quiz generated! Replace with real OpenAI later."
    });
});

// SUMMARIZER ENDPOINT
const { generateSummary } = require('./summarizer');

app.post('/api/summarize', async (req, res) => {
    console.log("📖 Summarize request received:", req.body);
    
    const { text, level = "detailed" } = req.body;
    
    if (!text || text.trim().length === 0) {
        return res.status(400).json({ 
            success: false, 
            error: "No text provided. Please provide notes to summarize." 
        });
    }
    
    try {
        const result = await generateSummary(text, level);
        res.json({
            success: true,
            summary: result.summary,
            level: result.level,
            originalTextLength: result.originalTextLength,
            message: "Summary generated successfully!"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

// Start server
const PORT = process.env.AI_PORT || 5001;
app.listen(PORT, () => {
    console.log(`
    ════════════════════════════════════════
    🤖 AI ENGINE IS RUNNING!
    ════════════════════════════════════════
    📍 URL: http://localhost:${PORT}
    ✅ Health: http://localhost:${PORT}/health
    🃏 Flashcard: POST /api/generate/flashcards
    ════════════════════════════════════════
    `);
});