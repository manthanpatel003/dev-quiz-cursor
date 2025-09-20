import express from "express";
import prisma from "../lib/prisma.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Get user progress statistics
router.get("/stats", authenticateToken, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        streak: true,
        level: true,
        xp: true,
      },
    });

    const progress = await prisma.userProgress.findMany({
      where: { userId: req.user.id },
    });

    const totalQuestions = progress.length;
    const correctAnswers = progress.filter((p) => p.isCorrect).length;
    const accuracy =
      totalQuestions > 0 ? (correctAnswers / totalQuestions) * 100 : 0;

    // Get recent activity (last 10 activities)
    const recentActivity = await prisma.userProgress.findMany({
      where: { userId: req.user.id },
      include: {
        question: {
          select: {
            content: true,
            difficulty: true,
            category: {
              select: { name: true },
            },
          },
        },
      },
      orderBy: { completedAt: "desc" },
      take: 10,
    });

    const formattedActivity = recentActivity.map((activity) => ({
      id: activity.id,
      type: activity.isCorrect ? "correct_answer" : "incorrect_answer",
      description: `${
        activity.isCorrect ? "Solved" : "Attempted"
      } ${activity.question.difficulty.toLowerCase()} ${
        activity.question.category.name
      } question`,
      timestamp: activity.completedAt,
    }));

    res.json({
      totalQuestions,
      correctAnswers,
      accuracy: Math.round(accuracy * 10) / 10, // Round to 1 decimal place
      currentStreak: user?.streak || 0,
      level: user?.level || "Beginner",
      xp: user?.xp || 0,
      recentActivity: formattedActivity,
    });
  } catch (error) {
    console.error("Error fetching progress:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Submit question answer
router.post("/submit", authenticateToken, async (req, res) => {
  try {
    const { questionId, isCorrect, timeSpent } = req.body;

    if (!questionId || typeof isCorrect !== "boolean") {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // Check if user already answered this question
    const existingProgress = await prisma.userProgress.findUnique({
      where: {
        userId_questionId: {
          userId: req.user.id,
          questionId,
        },
      },
    });

    if (existingProgress) {
      // Update existing progress (increment attempts)
      const updatedProgress = await prisma.userProgress.update({
        where: {
          userId_questionId: {
            userId: req.user.id,
            questionId,
          },
        },
        data: {
          isCorrect,
          timeSpent,
          attempts: existingProgress.attempts + 1,
          completedAt: new Date(),
        },
      });

      res.json({ message: "Progress updated", progress: updatedProgress });
    } else {
      // Create new progress entry
      const newProgress = await prisma.userProgress.create({
        data: {
          userId: req.user.id,
          questionId,
          isCorrect,
          timeSpent,
          attempts: 1,
        },
      });

      // Update user XP and streak if correct
      if (isCorrect) {
        const user = await prisma.user.findUnique({
          where: { id: req.user.id },
        });

        const xpGain = 10; // Base XP for correct answer
        await prisma.user.update({
          where: { id: req.user.id },
          data: {
            xp: (user?.xp || 0) + xpGain,
            streak: (user?.streak || 0) + 1,
          },
        });
      }

      res.json({ message: "Progress recorded", progress: newProgress });
    }
  } catch (error) {
    console.error("Error submitting progress:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
