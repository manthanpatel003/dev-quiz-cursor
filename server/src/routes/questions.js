import { GoogleGenerativeAI } from "@google/generative-ai";
import express from "express";

const router = express.Router();
console.log(process.env.GEMINI_API_KEY);
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Generate AI question
router.post("/generate", async (req, res) => {
  try {
    const { category, difficulty, type } = req.body;

    if (!category || !difficulty || !type) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const prompt = `
Generate a ${difficulty.toLowerCase()} level ${type
      .toLowerCase()
      .replace("_", " ")} question for the ${category} category.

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
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Parse the JSON response
    let questionData;
    try {
      console.log("AI Response:", text);

      // Extract JSON from markdown code blocks if present
      let jsonText = text.trim();
      if (jsonText.startsWith("```json") && jsonText.endsWith("```")) {
        jsonText = jsonText.slice(7, -3).trim(); // Remove ```json and ```
      } else if (jsonText.startsWith("```") && jsonText.endsWith("```")) {
        jsonText = jsonText.slice(3, -3).trim(); // Remove ``` and ```
      }

      questionData = JSON.parse(jsonText);
    } catch (parseError) {
      console.error("Failed to parse AI response:", parseError);
      console.error("Raw AI response:", text);
      throw new Error(
        `Failed to parse AI response: ${
          parseError instanceof Error
            ? parseError.message
            : "Unknown parsing error"
        }`
      );
    }

    res.json(questionData);
  } catch (error) {
    console.error("AI generation error:", error);
    res.status(500).json({ message: "Failed to generate question" });
  }
});

export default router;
