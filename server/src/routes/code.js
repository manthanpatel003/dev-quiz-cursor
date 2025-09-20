import express from "express";
import prisma from "../lib/prisma.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// Save code submission
router.post("/save", authenticateToken, async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const submission = await prisma.codeSubmission.create({
      data: {
        userId: req.user.id,
        code,
        language,
      },
    });

    res.json({
      message: "Code saved successfully",
      submission,
    });
  } catch (error) {
    console.error("Error saving code:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

// Get user's code submissions
router.get("/submissions", authenticateToken, async (req, res) => {
  try {
    const submissions = await prisma.codeSubmission.findMany({
      where: {
        userId: req.user.id,
      },
      orderBy: {
        createdAt: "desc",
      },
      take: 20, // Limit to last 20 submissions
    });

    res.json(submissions);
  } catch (error) {
    console.error("Error fetching submissions:", error);
    res.status(500).json({ message: "Internal server error" });
  }
});

export default router;
