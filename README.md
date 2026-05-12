# StudyGenius AI - AI Engine

> An intelligent API service that converts lecture notes into flashcards, quizzes, and summaries automatically.

---

## 🚀 Live API

**Base URL:** `https://studygenius-ai.onrender.com`

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | Check server status |
| `/api/generate/flashcards` | POST | Generate flashcards from notes |
| `/api/generate/quiz` | POST | Generate quiz from notes |
| `/api/summarize` | POST | Generate summary from notes |

---

## 📦 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **Render** - Cloud deployment
- **GitHub** - Version control

---

## 🛠️ Installation (Local Development)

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