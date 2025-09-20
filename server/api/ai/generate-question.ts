import { NextApiRequest, NextApiResponse } from 'next'
import { GoogleGenerativeAI } from '@google/generative-ai'

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!)

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' })
  }

  const { category, difficulty, type } = req.body

  if (!category || !difficulty || !type) {
    return res.status(400).json({ message: 'Missing required fields' })
  }

  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' })

    const prompt = `
Generate a ${difficulty.toLowerCase()} level ${type.toLowerCase().replace('_', ' ')} question for the ${category} category.

Requirements:
- Make it educational and challenging
- Include clear, concise content
- For multiple choice: provide 4 options with only one correct answer
- For true/false: provide a clear statement
- For code completion: provide a code snippet with missing parts
- For logic puzzles: provide a scenario with logical reasoning
- For algorithm questions: ask about algorithm concepts or implementation

Format the response as JSON with the following structure:
{
  "content": "The question content",
  "options": ["Option 1", "Option 2", "Option 3", "Option 4"] (only for multiple choice),
  "correctAnswer": "The correct answer",
  "explanation": "Explanation of why this is the correct answer"
}

Category: ${category}
Difficulty: ${difficulty}
Type: ${type}
`

    const result = await model.generateContent(prompt)
    const response = await result.response
    const text = response.text()

    // Parse the JSON response
    let questionData
    try {
      questionData = JSON.parse(text)
    } catch (parseError) {
      // If parsing fails, create a fallback question
      questionData = {
        content: `What is the time complexity of binary search?`,
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 'O(log n)',
        explanation: 'Binary search has O(log n) time complexity because it eliminates half of the remaining elements in each iteration.'
      }
    }

    res.status(200).json(questionData)
  } catch (error) {
    console.error('AI generation error:', error)
    res.status(500).json({ message: 'Failed to generate question' })
  }
}