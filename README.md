# StudyGenius-AI

> An intelligent API service that converts lecture notes into flashcards, quizzes, and summaries automatically.

---

## Live API

**Base URL:** `https://studygenius-ai.onrender.com`

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Check server status |
| `/api/generate/flashcards` | POST | Generate flashcards from notes |
| `/api/generate/quiz` | POST | Generate quiz from notes |
| `/api/summarize` | POST | Generate summary from notes |

---

## Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Render** - Cloud deployment
- **GitHub** - Version control

---

## Installation (Local Development)

```bash
# Clone repository
git clone https://github.com/JyotiAnupam/StudyGenius-AI.git
cd StudyGenius-AI

# Install dependencies
npm install

# Create .env file
echo OPENAI_API_KEY=your_api_key_here > .env

# Start server
node server.js

# Server runs on
http://localhost:5001

# API Documentation
1.Health Check
GET /health

# Response:
{
    "status": "AI Engine Running",
    "timestamp": "2026-05-11T...",
    "endpoints": ["/health", "/api/generate/flashcards", "/api/generate/quiz", "/api/summarize"]
}


2.Generate Flashcards
POST /api/generate/flashcards
Content-Type: application/json

# Request Body:
{
    "text": "Your lecture notes here...",
    "numCards": 5
}

# Response:
json
{
    "success": true,
    "flashcards": [
        {
            "question": "What is X?",
            "answer": "X is..."
        }
    ]
}

# Example (curl):
curl -X POST http://localhost:5001/api/generate/flashcards -H "Content-Type: application/json" -d "{\"text\":\"Photosynthesis converts sunlight to energy\",\"numCards\":2}"


3.Generate Quiz
POST /api/generate/quiz
Content-Type: application/json

# Reqest Body:
{
    "text": "Your lecture notes here...",
    "numQuestions": 5
}

# Response:
{
    "success": true,
    "quiz": {
        "title": "Generated Quiz",
        "questions": [...]
    }
}

# Example(curl):
curl -X POST http://localhost:5001/api/generate/quiz -H "Content-Type: application/json" -d "{\"text\":\"Python is a programming language\",\"numQuestions\":2}"


4.Generate Summary:
POST /api/summarize
Content-Type: application/json

# Request Body:
{
    "text": "Your lecture notes here...",
    "level": "detailed"
}
# Levels:
. brief 
. detailed
. exam

# Response:
{
    "success": true,
    "summary": "SUMMARY: ..."
}

# Example (curl:)
curl -X POST http://localhost:5001/api/summarize -H "Content-Type: application/json" -d "{\"text\":\"Machine learning enables learning from data\",\"level\":\"brief\"}"

# Environmental Variables
Variable: OPENAI_API-KEY
Description: OpenAI API Key

Variable: PORT
Description: Server port (default:5001)

# License
This project is for educational purposes.

# Links
. GitHub:
https://github.com/JyotiAnupam/StudyGenius-AI

. Live API:
https://studygenius-ai-0qi6.onrender.com/health


