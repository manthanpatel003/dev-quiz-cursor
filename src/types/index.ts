export interface User {
  id: string
  email: string
  name?: string
  image?: string
  bio?: string
  location?: string
  website?: string
  github?: string
  linkedin?: string
  streak: number
  level: string
  xp: number
  createdAt: Date
  updatedAt: Date
}

export interface Question {
  id: string
  type: QuestionType
  content: string
  options?: string[]
  correctAnswer: string
  explanation?: string
  difficulty: Difficulty
  categoryId: string
  createdAt: Date
  updatedAt: Date
}

export interface Category {
  id: string
  name: string
  description?: string
  createdAt: Date
  updatedAt: Date
}

export interface UserProgress {
  id: string
  userId: string
  questionId: string
  isCorrect: boolean
  completedAt: Date
  timeSpent?: number
  attempts: number
}

export interface CodeSubmission {
  id: string
  userId: string
  code: string
  language: string
  createdAt: Date
}

export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TRUE_FALSE = 'TRUE_FALSE',
  CODE_COMPLETION = 'CODE_COMPLETION',
  LOGIC_PUZZLE = 'LOGIC_PUZZLE',
  ALGORITHM = 'ALGORITHM'
}

export enum Difficulty {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED'
}

export interface QuestionGenerationRequest {
  category: string
  difficulty: Difficulty
  type: QuestionType
}

export interface QuestionGenerationResponse {
  content: string
  options?: string[]
  correctAnswer: string
  explanation: string
}