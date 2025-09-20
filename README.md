# AI Learning Platform

A comprehensive learning platform with AI-powered questions, built-in code editor, and user management system.

## Features

- 🤖 **AI-Generated Questions**: Get unlimited practice with AI-generated questions tailored to your skill level
- 💻 **Built-in Code Editor**: Practice coding with Monaco Editor supporting multiple languages
- 📊 **Progress Tracking**: Monitor your learning journey with detailed analytics and streaks
- 🔐 **Authentication**: Secure user authentication with NextAuth.js
- 📱 **Responsive Design**: Modern, mobile-first design with dark/light mode support

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes, Prisma ORM
- **Database**: PostgreSQL
- **Authentication**: NextAuth.js
- **AI**: Google Gemini API
- **Code Editor**: Monaco Editor
- **Charts**: Recharts
- **UI Components**: Custom components with Tailwind CSS

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- Google Gemini API key

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ai-learning-platform
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.local.example .env.local
```

4. Configure your environment variables in `.env.local`:
```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/ai_learning_platform?schema=public"

# NextAuth
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"

# Gemini AI
GEMINI_API_KEY="your-gemini-api-key-here"

# Google OAuth (optional)
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
```

5. Set up the database:
```bash
npx prisma db push
```

6. Generate Prisma client:
```bash
npx prisma generate
```

7. Start the development server:
```bash
npm run dev
```

8. Open [http://localhost:3000](http://localhost:3000) in your browser.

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