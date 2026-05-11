// flashcardGenerator.js - Converts notes to flashcards
const { OpenAI } = require('openai');
const { withCache, getCacheKey } = require('./optimizer');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

async function generateFlashcards(text, numCards = 8) {
    const cacheKey = getCacheKey(text, 'flashcards', { numCards });
    
    return withCache(cacheKey, async () => {
        const prompt = `You are an expert educator. Convert the following study material into ${numCards} high-quality flashcards.

STUDY MATERIAL:
${text}

INSTRUCTIONS FOR FLASHCARDS:
1. Each flashcard should have a clear QUESTION and a detailed ANSWER
2. Questions should test UNDERSTANDING, not just facts
3. Answers should be concise but complete
4. Cover the MOST IMPORTANT concepts from the material
5. Mix of definition, application, and comparison questions

OUTPUT FORMAT:
Return ONLY a JSON array. No extra text. Example:
[
    {"question": "What is X?", "answer": "X is..."},
    {"question": "How does Y work?", "answer": "Y works by..."}
]

Generate the flashcards now:`;

        try {
            const response = await openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [{ role: 'user', content: prompt }],
                temperature: 0.7,
                max_tokens: 2000
            });

            let content = response.choices[0].message.content;
            // Clean the response: remove markdown code blocks
            content = content.replace(/```json/g, '').replace(/```/g, '').trim();
            
            const flashcards = JSON.parse(content);
            return flashcards.slice(0, numCards);
            
        } catch (error) {
            console.error('OpenAI API error:', error.message);
            throw error;
        }
    });
}

module.exports = { generateFlashcards };