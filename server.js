// server.js - Working with Mock Data
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Mock Data for Flashcards
const mockFlashcards = [
    { question: "What is photosynthesis?", answer: "The process plants use to convert sunlight into energy." },
    { question: "Where does photosynthesis occur?", answer: "In the chloroplasts of plant cells." },
    { question: "What is the main output of photosynthesis?", answer: "Glucose and oxygen." },
    { question: "What is machine learning?", answer: "A subset of AI that enables systems to learn from data." },
    { question: "What is Python?", answer: "A programming language known for simplicity and readability." }
];

// Mock Data for Quiz
const mockQuiz = {
    title: "Sample Quiz",
    questions: [
        {
            type: "mcq",
            question: "What is photosynthesis?",
            options: ["A) Process of converting sunlight to energy", "B) Process of breathing", "C) Process of eating", "D) Process of sleeping"],
            correctAnswer: "A",
            explanation: "Photosynthesis is the process plants use to convert sunlight into chemical energy."
        },
        {
            type: "truefalse",
            question: "Python is a compiled programming language.",
            correctAnswer: "false",
            explanation: "Python is interpreted, not compiled."
        },
        {
            type: "fill",
            question: "Machine learning is a subset of _____.",
            correctAnswer: "artificial intelligence",
            explanation: "Machine learning falls under the broader field of artificial intelligence."
        }
    ]
};

// Mock Data for Summary
const mockSummaries = {
    brief: "Photosynthesis converts sunlight to energy in plants. It occurs in chloroplasts.",
    detailed: "Photosynthesis is the biological process by which plants, algae, and some bacteria convert light energy from the sun into chemical energy in the form of glucose. This process occurs in specialized organelles called chloroplasts, which contain chlorophyll. The overall equation is 6CO2 + 6H2O + light → C6H12O6 + 6O2.",
    exam: "KEY POINTS FOR EXAM:\n- Photosynthesis converts light energy to chemical energy\n- Occurs in chloroplasts\n- Chlorophyll captures sunlight\n- Produces glucose and oxygen\n- Equation: 6CO2 + 6H2O + light → C6H12O6 + 6O2"
};

// Configure multer for file upload
const storage = multer.diskStorage({
    destination: './uploads/',
    filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage: storage });

// Create uploads folder if not exists
if (!fs.existsSync('./uploads')) fs.mkdirSync('./uploads');

// Store uploaded content (simple memory storage)
let userContent = {};

// ============ HEALTH CHECK ============
app.get('/health', (req, res) => {
    res.json({ status: "AI Engine Running", timestamp: new Date().toISOString() });
});

// ============ FILE UPLOAD ============
app.post('/api/upload', upload.single('file'), (req, res) => {
    const { userId, text } = req.body;
    let content = '';
    let fileName = '';
    
    try {
        if (req.file) {
            fileName = req.file.originalname;
            // For demo, just store filename (in real app, you'd extract text)
            content = `File uploaded: ${fileName}. Content would be extracted here.`;
            fs.unlinkSync(req.file.path);
        } else if (text) {
            content = text;
            fileName = `note_${Date.now()}.txt`;
        } else {
            return res.status(400).json({ error: 'No file or text provided' });
        }
        
        // Store content
        if (!userContent[userId]) {
            userContent[userId] = [];
        }
        userContent[userId].push({
            id: Date.now(),
            name: fileName,
            content: content,
            timestamp: new Date().toISOString()
        });
        
        res.json({ 
            success: true, 
            message: `Added "${fileName}" successfully`,
            contentId: userContent[userId].length - 1
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ============ GENERATE FLASHCARDS ============
app.post('/api/generate/flashcards', (req, res) => {
    const { userId, numCards = 5 } = req.body;
    
    // Return mock flashcards
    const flashcards = mockFlashcards.slice(0, Math.min(numCards, mockFlashcards.length));
    
    res.json({
        success: true,
        flashcards: flashcards,
        message: "Flashcards generated from mock data"
    });
});

// ============ GENERATE QUIZ ============
app.post('/api/generate/quiz', (req, res) => {
    const { userId, numQuestions = 3 } = req.body;
    
    // Return mock quiz
    const limitedQuiz = {
        title: mockQuiz.title,
        questions: mockQuiz.questions.slice(0, Math.min(numQuestions, mockQuiz.questions.length))
    };
    
    res.json({
        success: true,
        quiz: limitedQuiz,
        message: "Quiz generated from mock data"
    });
});

// ============ GENERATE SUMMARY ============
app.post('/api/summarize', (req, res) => {
    const { userId, level = 'detailed' } = req.body;
    
    let summary = mockSummaries[level] || mockSummaries.detailed;
    
    res.json({
        success: true,
        summary: summary,
        level: level,
        message: "Summary generated from mock data"
    });
});

// ============ GET USER CONTENT ============
app.get('/api/contents/:userId', (req, res) => {
    const { userId } = req.params;
    const contents = userContent[userId] || [];
    res.json({ success: true, contents: contents });
});

// ============ DELETE CONTENT ============
app.delete('/api/contents/:userId/:contentId', (req, res) => {
    const { userId, contentId } = req.params;
    
    if (userContent[userId] && userContent[userId][contentId]) {
        userContent[userId].splice(contentId, 1);
        res.json({ success: true, message: "Content deleted" });
    } else {
        res.json({ success: false, message: "Content not found" });
    }
});

// ============ START SERVER ============
const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
    console.log(`
    ═══════════════════════════════════════════════════════
    🤖 AI ENGINE RUNNING (MOCK DATA MODE)
    ═══════════════════════════════════════════════════════
    
    📍 URL: http://localhost:${PORT}
    
    ✅ GET  /health
    ✅ POST /api/upload (Upload PDF/TXT/Text)
    ✅ POST /api/generate/flashcards
    ✅ POST /api/generate/quiz
    ✅ POST /api/summarize
    ✅ GET  /api/contents/:userId
    ✅ DELETE /api/contents/:userId/:contentId
    
    📝 Using MOCK DATA for all AI features
    ═══════════════════════════════════════════════════════
    `);
});