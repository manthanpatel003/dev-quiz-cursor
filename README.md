# 🚀 AI Learning Platform - Next Level

A cutting-edge AI-powered learning platform with beautiful animations, separate backend architecture, and modern UI components.

## ✨ Features

- 🤖 **AI-Generated Questions**: Unlimited practice with Google Gemini AI-powered questions
- 💻 **Advanced Code Editor**: Monaco Editor with multi-language support
- 📊 **Smart Progress Tracking**: Detailed analytics with animated progress rings
- 🔐 **Secure Authentication**: NextAuth.js with GitHub OAuth
- 🎨 **Modern Animations**: Framer Motion, GSAP, and particle effects
- 📱 **Responsive Design**: Beautiful glassmorphism UI with dark/light mode
- 🏗️ **Microservices Architecture**: Separate Express backend and Next.js frontend

## 🛠️ Tech Stack

### Frontend (Next.js)

- **Framework**: Next.js 15 with App Router
- **UI**: React 19, TypeScript, Tailwind CSS
- **Animations**: Framer Motion, GSAP, React Particles
- **Code Editor**: Monaco Editor
- **Authentication**: NextAuth.js (GitHub OAuth)

### Backend (Express)

- **Framework**: Express.js with Node.js
- **Database**: MongoDB with Prisma ORM
- **AI**: Google Gemini API
- **Security**: Helmet, CORS, JWT

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- MongoDB database (local or cloud)
- Google Gemini API key

### ⚡ One-Command Setup

```bash
# Install all dependencies (frontend + backend)
npm run install:all

# Start both servers simultaneously
npm run dev:both
```

### 📋 Manual Setup

#### 1. Clone & Install

```bash
git clone <repository-url>
cd ai-learning-platform
npm run install:all
```

#### 2. Environment Configuration

**Frontend (.env.local):**

```env
# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000/api

# NextAuth
NEXTAUTH_SECRET=your-nextauth-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# GitHub OAuth
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
```

**Backend (server/.env):**

```env
# Database
DATABASE_URL=mongodb://localhost:27017/ai_learning_platform

# Security
JWT_SECRET=your-jwt-secret-key-here
PORT=5000
NODE_ENV=development

# AI
GEMINI_API_KEY=your-gemini-api-key-here

# CORS
CORS_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

#### 3. Database Setup

```bash
cd server
npx prisma generate
npx prisma db push
```

#### 4. Start Development Servers

**Option 1: Both servers at once**

```bash
npm run dev:both
```

**Option 2: Separate terminals**

```bash
# Terminal 1: Backend
npm run dev:server

# Terminal 2: Frontend
npm run dev
```

#### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000/api
- **Health Check**: http://localhost:5000/health

## Project Structure

```
/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   ├── auth/              # Authentication pages
│   │   ├── dashboard/         # Dashboard page
│   │   ├── questions/         # Questions page
│   │   ├── code-editor/       # Code editor page
│   │   ├── profile/           # Profile page
│   │   └── progress/          # Progress page
│   ├── components/            # React components
│   │   ├── ui/               # UI components
│   │   ├── providers.tsx     # Context providers
│   │   └── error-boundary.tsx # Error boundary
│   ├── lib/                  # Utility functions
│   ├── types/                # TypeScript type definitions
│   └── hooks/                # Custom React hooks
├── server/                   # Server-side code
│   ├── prisma/              # Prisma client
│   └── api/                 # API utilities
├── prisma/                  # Database schema
└── public/                  # Static assets
```

## Features Overview

### AI Question Generation

- Multiple question types: Multiple choice, True/False, Code completion, Logic puzzles, Algorithm questions
- Difficulty levels: Beginner, Intermediate, Advanced
- Categories: Algorithms, Data Structures, Problem Solving, Logic
- Real-time AI-powered question generation using Google Gemini

### Code Editor

- Monaco Editor integration
- Support for multiple programming languages
- Syntax highlighting and auto-completion
- Code execution simulation
- Save and load code snippets

### User Management

- User registration and authentication
- Profile management with social links
- Progress tracking and analytics
- Learning streaks and XP system
- Level progression

### Dashboard

- Overview of learning progress
- Recent activity feed
- Quick access to features
- Statistics and achievements

## API Endpoints

- `POST /api/auth/register` - User registration
- `POST /api/ai/generate-question` - Generate AI questions
- `POST /api/code/save` - Save code submissions

## Database Schema

The application uses PostgreSQL with Prisma ORM. Key models include:

- **User**: User accounts and profiles
- **Question**: AI-generated questions
- **UserProgress**: User progress tracking
- **CodeSubmission**: Saved code snippets
- **Category**: Question categories

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@ailearningplatform.com or create an issue in the repository.
