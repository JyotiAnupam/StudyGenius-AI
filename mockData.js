// mockData.js - Backup data when API fails
const mockFlashcards = [
    {
        question: "What is the main purpose of active recall in learning?",
        answer: "Active recall strengthens neural connections and improves long-term memory retention compared to passive review."
    },
    {
        question: "How does spaced repetition improve learning?",
        answer: "It reviews information at increasing intervals, just before you're likely to forget, which optimizes memory consolidation."
    },
    {
        question: "What is the difference between memorization and understanding?",
        answer: "Memorization is rote recall of facts; understanding involves knowing how facts connect and apply to new situations."
    },
    {
        question: "Why are flashcards effective for studying?",
        answer: "They force active recall, are portable, allow spaced repetition, and provide immediate feedback on knowledge gaps."
    }
];

const mockQuiz = {
    title: "Sample Quiz - Learning Techniques",
    questions: [
        {
            type: "mcq",
            question: "Which study technique has been proven most effective for long-term retention?",
            options: ["A) Re-reading notes", "B) Highlighting text", "C) Active recall testing", "D) Listening to recordings"],
            correctAnswer: "C",
            explanation: "Active recall testing forces your brain to retrieve information, strengthening memory pathways."
        },
        {
            type: "truefalse",
            question: "Spaced repetition means studying the same topic every day without breaks.",
            correctAnswer: "false",
            explanation: "Spaced repetition involves increasing intervals between reviews, not daily repetition."
        },
        {
            type: "fill",
            question: "The _____ effect describes how testing yourself improves memory more than restudying.",
            correctAnswer: "testing",
            explanation: "The testing effect is a well-documented phenomenon in cognitive science."
        }
    ]
};

module.exports = { mockFlashcards, mockQuiz };