'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { 
  CodeBracketIcon, 
  ArrowLeftIcon,
  CheckCircleIcon,
  XCircleIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline'
import { QuestionType, Difficulty } from '@/types'
import toast from 'react-hot-toast'

interface Question {
  content: string
  options?: string[]
  correctAnswer: string
  explanation: string
}

export default function Questions() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [question, setQuestion] = useState<Question | null>(null)
  const [selectedAnswer, setSelectedAnswer] = useState<string>('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [category, setCategory] = useState('Algorithms')
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.BEGINNER)
  const [questionType, setQuestionType] = useState<QuestionType>(QuestionType.MULTIPLE_CHOICE)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/signin')
    }
  }, [status, router])

  const generateQuestion = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/ai/generate-question', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          category,
          difficulty,
          type: questionType,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setQuestion(data)
        setSelectedAnswer('')
        setShowResult(false)
      } else {
        toast.error('Failed to generate question')
      }
    } catch (error) {
      toast.error('An error occurred')
    } finally {
      setIsLoading(false)
    }
  }

  const checkAnswer = () => {
    if (!question || !selectedAnswer) return

    const correct = selectedAnswer === question.correctAnswer
    setIsCorrect(correct)
    setShowResult(true)

    if (correct) {
      toast.success('Correct! Well done!')
    } else {
      toast.error('Incorrect. Try again!')
    }
  }

  const nextQuestion = () => {
    generateQuestion()
  }

  if (status === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                onClick={() => router.push('/dashboard')}
                className="mr-4"
              >
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
              <div className="flex items-center space-x-2">
                <CodeBracketIcon className="h-8 w-8 text-blue-600" />
                <span className="text-xl font-bold text-gray-900 dark:text-white">AI Learning</span>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Question Settings */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Question Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value="Algorithms">Algorithms</option>
                <option value="Data Structures">Data Structures</option>
                <option value="Problem Solving">Problem Solving</option>
                <option value="Logic">Logic</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Difficulty
              </label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as Difficulty)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value={Difficulty.BEGINNER}>Beginner</option>
                <option value={Difficulty.INTERMEDIATE}>Intermediate</option>
                <option value={Difficulty.ADVANCED}>Advanced</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Type
              </label>
              <select
                value={questionType}
                onChange={(e) => setQuestionType(e.target.value as QuestionType)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
              >
                <option value={QuestionType.MULTIPLE_CHOICE}>Multiple Choice</option>
                <option value={QuestionType.TRUE_FALSE}>True/False</option>
                <option value={QuestionType.CODE_COMPLETION}>Code Completion</option>
                <option value={QuestionType.LOGIC_PUZZLE}>Logic Puzzle</option>
                <option value={QuestionType.ALGORITHM}>Algorithm</option>
              </select>
            </div>
          </div>
          <div className="mt-4">
            <Button onClick={generateQuestion} disabled={isLoading}>
              {isLoading ? 'Generating...' : 'Generate New Question'}
            </Button>
          </div>
        </div>

        {/* Question Display */}
        {question && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
            <div className="mb-6">
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">
                {question.content}
              </h3>

              {question.options && (
                <div className="space-y-3">
                  {question.options.map((option, index) => (
                    <label
                      key={index}
                      className={`flex items-center p-4 border rounded-lg cursor-pointer transition-colors ${
                        selectedAnswer === option
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                      }`}
                    >
                      <input
                        type="radio"
                        name="answer"
                        value={option}
                        checked={selectedAnswer === option}
                        onChange={(e) => setSelectedAnswer(e.target.value)}
                        className="sr-only"
                      />
                      <span className="text-gray-900 dark:text-white">{option}</span>
                    </label>
                  ))}
                </div>
              )}

              {questionType === QuestionType.TRUE_FALSE && (
                <div className="space-y-3">
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="answer"
                      value="true"
                      checked={selectedAnswer === 'true'}
                      onChange={(e) => setSelectedAnswer(e.target.value)}
                      className="sr-only"
                    />
                    <span className="text-gray-900 dark:text-white">True</span>
                  </label>
                  <label className="flex items-center p-4 border rounded-lg cursor-pointer transition-colors">
                    <input
                      type="radio"
                      name="answer"
                      value="false"
                      checked={selectedAnswer === 'false'}
                      onChange={(e) => setSelectedAnswer(e.target.value)}
                      className="sr-only"
                    />
                    <span className="text-gray-900 dark:text-white">False</span>
                  </label>
                </div>
              )}
            </div>

            <div className="flex space-x-4">
              <Button onClick={checkAnswer} disabled={!selectedAnswer || showResult}>
                Check Answer
              </Button>
              {showResult && (
                <Button onClick={nextQuestion} variant="outline">
                  Next Question
                </Button>
              )}
            </div>

            {/* Result Display */}
            {showResult && (
              <div className={`mt-6 p-4 rounded-lg ${
                isCorrect 
                  ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                  : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
              }`}>
                <div className="flex items-center mb-2">
                  {isCorrect ? (
                    <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                  ) : (
                    <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                  )}
                  <span className={`font-medium ${
                    isCorrect ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                  }`}>
                    {isCorrect ? 'Correct!' : 'Incorrect'}
                  </span>
                </div>
                <div className="flex items-start">
                  <LightBulbIcon className="h-5 w-5 text-yellow-600 mr-2 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white mb-1">Explanation:</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{question.explanation}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {!question && !isLoading && (
          <div className="text-center py-12">
            <CodeBracketIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
              Ready to start practicing?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Generate your first AI-powered question to begin your learning journey.
            </p>
            <Button onClick={generateQuestion}>
              Generate Question
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}