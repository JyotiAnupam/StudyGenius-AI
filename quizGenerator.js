// quizGenerator.js - Creates quizzes from notes
const { OpenAI } = require('openai');
const { withCache, getCacheKey } = require('./optimizer');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function generateQuiz(text, numQuestions = 10) {
    const cacheKey = getCacheKey(text, 'quiz', { numQuestions });
    
    return withCache(cacheKey, async () => {
        const prompt = `Create a quiz with ${numQuestions} questions based on this material:

MATERIAL:
${text}

REQUIREMENTS:
- Question types: 60% multiple choice, 20% true/false, 20% fill-in-the-blank
- Each question must have an explanation for the correct answer
- Questions should test understanding, not memory

OUTPUT FORMAT (JSON):
{
    "title": "Generated Quiz - [Topic Name]",
    "questions": [
        {
            "type": "mcq",
            "question": "What is ...?",
            "options": ["A) ...", "B) ...", "C) ...", "D) ..."],
            "correctAnswer": "A",
            "explanation": "... because ..."
        },
        {
            "type": "truefalse",
            "question": "Statement about topic...",
            "correctAnswer": "true",
            "explanation": "This is true because..."
        },
        {
            "type": "fill",
            "question": "The _____ is responsible for ...",
            "correctAnswer": "correct word",
            "explanation": "The correct word is ..."
        }
    ]
}

Generate the quiz now. Return ONLY the JSON:`;

        try {
            const response = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.7,
                max_tokens: 2500
            });

            let content = response.choices[0].message.content;
            content = content.replace(/```json/g, '').replace(/```/g, '').trim();
            return JSON.parse(content);
            
        } catch (error) {
            console.error('Quiz generation error:', error.message);
            throw error;
        }
    });
}

module.exports = { generateQuiz };