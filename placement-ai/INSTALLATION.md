
# Placement 360 - Installation and Setup Guide

## 1. Project Overview

Placement 360 is an AI-powered Training and Placement Support System that helps students prepare for placement interviews, evaluate their performance, identify skill gaps, and generate personalized learning roadmaps.

### Main Features
- Student authentication and login
- AI-powered mock interviews
- Adaptive interview difficulty
- AI-based answer evaluation
- Interview history and performance analysis
- Skill gap analysis
- Personalized learning roadmap
- Student profile management
- Change password functionality

## 2. Technology Stack

### Frontend
- React
- Vite
- JavaScript
- CSS
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

### AI Integration
- Google Gemini API
- @google/genai

## 3. Prerequisites

Install the following software before running the project:

- Node.js (LTS version recommended)
- npm (included with Node.js)
- MongoDB Community Server or MongoDB Atlas account
- MongoDB Compass (optional, for database management)
- Git
- Visual Studio Code (recommended)

Verify installation:

```bash
node -v
npm -v
git --version
```

## 4. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Navigate to the project:

```bash
cd placement-ai
```

## 5. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/Pr_pote
JWT_SECRET=replace_with_a_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

### Environment Variables

- PORT: Backend server port
- MONGO_URI: MongoDB connection string
- JWT_SECRET: Secret used to sign authentication tokens
- GEMINI_API_KEY: Google Gemini API key
- GEMINI_MODEL: Gemini model used for AI operations

### MongoDB Setup

1. Install and start MongoDB locally, or create a MongoDB Atlas cluster.
2. Configure the MongoDB connection string in `.env`.
3. The application uses the database named `Pr_pote`.
4. MongoDB creates collections automatically when data is inserted.

### Gemini API Setup

1. Visit https://aistudio.google.com/
2. Sign in with your Google account.
3. Generate a Gemini API key.
4. Add the key to the backend `.env` file.

Start the backend:

```bash
npm start
```

Backend runs at:

http://localhost:5000

## 6. Frontend Setup

Open a new terminal.

Navigate to the frontend directory:

```bash
cd placement-ai/frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
```

Frontend runs at:

http://localhost:5173

## 7. Running the Project

Keep two terminals open.

### Terminal 1 - Backend

```bash
cd placement-ai/backend
npm start
```

### Terminal 2 - Frontend

```bash
cd placement-ai/frontend
npm run dev
```

Open your browser:

http://localhost:5173

## 8. Authentication

- Register a student account.
- Activate the account if email activation is enabled.
- Log in using registered credentials.
- Access the student dashboard.

## 9. Security Notes

- Never commit `.env` files.
- Never share your Gemini API key or JWT secret.
- Passwords are hashed using bcryptjs.
- Protected APIs require JWT authentication.
- Use environment variables for sensitive configuration.

## 10. Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running.
- Verify the connection string in `.env`.

### Gemini API Error
- Check the API key.
- Verify the configured model.
- Check API usage limits and availability.

### Frontend Cannot Connect to Backend
- Ensure the backend is running on port 5000.
- Check frontend API URLs.
- Verify authentication token handling.

### Dependencies Missing
Run:

```bash
npm install
```

inside the relevant frontend or backend directory.

---

Developed as an AI-powered Training and Placement Support System.

## 11. Verified Project Commands

### Backend

```bash
cd backend
npm install
npm start
```

For development with automatic restart:

```bash
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend Health Check

Open the following URL after starting the backend:

http://localhost:5000/api/health

Expected response:

```json
{
  "success": true,
  "message": "AI Placement Backend is running!"
}
```

### Optional AI Test

The backend package provides an AI test script:

```bash
npm run test:ai
```

This runs `index.js` and is separate from the main Express server.
