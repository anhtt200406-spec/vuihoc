import { useMemo, useState } from "react";
import Chatbot from "./components/Chatbot.jsx";
import ExerciseCard from "./components/ExerciseCard.jsx";
import FeedbackCard from "./components/FeedbackCard.jsx";
import Header from "./components/Header.jsx";
import LessonCard from "./components/LessonCard.jsx";
import { mockLesson } from "./data/mockLessons.js";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function App() {
  const [started, setStarted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [nextStep, setNextStep] = useState(null);
  const [nextStepLoading, setNextStepLoading] = useState(false);
  const [nextStepError, setNextStepError] = useState("");

  const score = useMemo(
    () =>
      mockLesson.questions.reduce(
        (total, question) => total + (answers[question.id] === question.correctAnswer ? 1 : 0),
        0
      ),
    [answers]
  );

  function chooseAnswer(questionId, option) {
    setAnswers((current) => ({ ...current, [questionId]: option }));
  }

  function submitAnswers() {
    if (Object.keys(answers).length !== mockLesson.questions.length) return;
    setSubmitted(true);
  }

  async function askNextStep() {
    setNextStepLoading(true);
    setNextStepError("");

    const wrongAnswers = mockLesson.questions
      .filter((question) => answers[question.id] !== question.correctAnswer)
      .map((question) => ({
        question: question.question,
        studentAnswer: answers[question.id],
        correctAnswer: question.correctAnswer
      }));

    try {
      const response = await fetch(`${API_BASE_URL}/api/next-step`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentName: mockLesson.studentName,
          grade: mockLesson.grade,
          topic: mockLesson.topic,
          score,
          totalQuestions: mockLesson.questions.length,
          wrongAnswers
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể lấy gợi ý.");
      setNextStep(data);
    } catch (err) {
      setNextStepError(
        err.message ||
          "AI đang hơi bận một chút. Em vẫn có thể ôn lại phần quy đồng mẫu số trước nhé!"
      );
    } finally {
      setNextStepLoading(false);
    }
  }

  return (
    <div className="min-h-screen text-vui-ink">
      <Header />
      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:px-6 md:py-8">
        <LessonCard lesson={mockLesson} onStart={() => setStarted(true)} started={started} />

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
          <div className="grid gap-6">
            {started && (
              <ExerciseCard
                questions={mockLesson.questions}
                answers={answers}
                submitted={submitted}
                onChoose={chooseAnswer}
                onSubmit={submitAnswers}
              />
            )}

            {submitted && (
              <FeedbackCard
                questions={mockLesson.questions}
                answers={answers}
                score={score}
                nextStep={nextStep}
                nextStepLoading={nextStepLoading}
                nextStepError={nextStepError}
                onAskNextStep={askNextStep}
              />
            )}
          </div>

          <Chatbot lesson={mockLesson} />
        </div>
      </main>
    </div>
  );
}
