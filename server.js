// server.js - FIXED VERSION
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
    const flashcards = mockFlashcards.slice(0, numCards);
    
    res.json({
        success: true,
        flashcards: flashcards
    });
});

// Quiz endpoint
app.post('/api/generate/quiz', (req, res) => {
    const { text, numQuestions = 2 } = req.body;
    
    const mockQuiz = {
        title: "Generated Quiz",
        questions: [
            {
                type: "mcq",
                question: "Sample question?",
                options: ["A", "B", "C", "D"],
                correctAnswer: "A",
                explanation: "Sample explanation"
            }
        ]
    };
    
    res.json({ success: true, quiz: mockQuiz });
});

// Summarizer endpoint
app.post('/api/summarize', (req, res) => {
    const { text, level = "detailed" } = req.body;
    
    const summary = `📖 SUMMARY:\n\n${text.substring(0, 200)}...`;
    
    res.json({ success: true, summary: summary });
});

// Start server
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`🤖 AI Engine running on port ${PORT}`);
});
