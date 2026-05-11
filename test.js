// test.js - Test your AI engine
const { generateFlashcards } = require('./flashcardGenerator');
const { generateQuiz } = require('./quizGenerator');

async function test() {
    console.log('🧪 TESTING AI ENGINE\n');
    
    const testText = `Photosynthesis is the process plants use to convert sunlight into energy. 
    It occurs in chloroplasts using chlorophyll. The equation is: 
    6CO2 + 6H2O + sunlight → C6H12O6 + 6O2.`;
    
    console.log('📝 Test Text:', testText.substring(0, 100) + '...\n');
    
    // Test Flashcards
    console.log('🃏 Testing Flashcard Generator...');
    try {
        const flashcards = await generateFlashcards(testText, 3);
        console.log('✅ Generated', flashcards.length, 'flashcards');
        console.log('Sample:', flashcards[0]);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }
    
    console.log('\n📝 Testing Quiz Generator...');
    try {
        const quiz = await generateQuiz(testText, 3);
        console.log('✅ Generated quiz:', quiz.title);
        console.log('Questions:', quiz.questions.length);
    } catch (error) {
        console.log('❌ Error:', error.message);
    }
}

// Run test only if called directly
if (require.main === module) {
    test();
}

module.exports = { test };