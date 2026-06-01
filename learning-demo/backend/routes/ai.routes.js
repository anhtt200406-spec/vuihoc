import express from "express";
import { askChatbot, suggestNextStep } from "../services/gemini.service.js";

const router = express.Router();

router.post("/chat", async (req, res, next) => {
  try {
    const { message, lessonContext } = req.body;

    if (!isValidText(message) || !isValidText(lessonContext)) {
      return res.status(400).json({ error: "Em hãy nhập câu hỏi ngắn về bài học nhé." });
    }

    const reply = await askChatbot({ message, lessonContext });
    res.json({ reply });
  } catch (error) {
    next(error);
  }
});

router.post("/next-step", async (req, res, next) => {
  try {
    const { studentName, grade, topic, score, totalQuestions, wrongAnswers } = req.body;

    if (
      !isValidText(studentName) ||
      !Number.isInteger(grade) ||
      grade < 4 ||
      grade > 6 ||
      !isValidText(topic) ||
      !Number.isInteger(score) ||
      !Number.isInteger(totalQuestions) ||
      score < 0 ||
      totalQuestions <= 0 ||
      score > totalQuestions ||
      !Array.isArray(wrongAnswers) ||
      wrongAnswers.length > totalQuestions ||
      !wrongAnswers.every(isValidWrongAnswer)
    ) {
      return res.status(400).json({
        error: "Kết quả bài làm chưa đủ thông tin để AI gợi ý bước tiếp theo."
      });
    }

    const suggestion = await suggestNextStep({
      studentName,
      grade,
      topic,
      score,
      totalQuestions,
      wrongAnswers
    });

    res.json(suggestion);
  } catch (error) {
    next(error);
  }
});

function isValidText(value) {
  return typeof value === "string" && value.trim().length > 0 && value.length <= 1000;
}

function isValidWrongAnswer(item) {
  return (
    item &&
    isValidText(item.question) &&
    isValidText(item.studentAnswer) &&
    isValidText(item.correctAnswer)
  );
}

export default router;
