import { CheckCircle2, Send } from "lucide-react";

export default function ExerciseCard({
  questions,
  answers,
  submitted,
  onChoose,
  onSubmit
}) {
  const answeredCount = Object.keys(answers).length;

  return (
    <section className="rounded-lg border-2 border-vui-line bg-white p-6 shadow-vui md:p-8">
      <div className="mb-6 flex flex-col justify-between gap-3 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-semibold text-vui-orange">Nhiệm vụ 5 phút</p>
          <h2 className="mt-2 text-3xl font-bold text-vui-ink">3 câu hỏi trắc nghiệm</h2>
        </div>
        <p className="rounded-full border border-vui-line bg-white px-4 py-2 text-sm font-bold text-vui-navy">
          Đã chọn {answeredCount}/{questions.length} câu
        </p>
      </div>

      <div className="grid gap-4">
        {questions.map((item, index) => (
          <article key={item.id} className="rounded-lg border-2 border-vui-line bg-white p-5">
            <h3 className="text-lg font-bold text-vui-ink">
              Câu {index + 1}: {item.question}
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {item.options.map((option) => {
                const selected = answers[item.id] === option;
                const isCorrect = submitted && option === item.correctAnswer;
                return (
                  <button
                    key={option}
                    type="button"
                    disabled={submitted}
                    onClick={() => onChoose(item.id, option)}
                    className={[
                      "flex min-h-12 items-center justify-between rounded-lg border-2 px-4 py-3 text-left text-sm font-semibold transition",
                      selected
                        ? "border-vui-orange bg-orange-100 text-vui-ink"
                        : "border-vui-line bg-white text-vui-ink hover:border-vui-orange",
                      isCorrect ? "border-vui-green bg-green-100" : "",
                      submitted ? "cursor-default" : "cursor-pointer"
                    ].join(" ")}
                  >
                    <span>{option}</span>
                    {(selected || isCorrect) && (
                      <CheckCircle2
                        size={18}
                        className={isCorrect ? "text-vui-green" : "text-vui-orange"}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={answeredCount < questions.length || submitted}
        className="mt-6 inline-flex min-h-12 items-center gap-3 rounded-full bg-vui-orange px-6 py-3 text-sm font-bold text-white shadow-vui transition hover:bg-vui-orangeDark disabled:cursor-not-allowed disabled:bg-vui-muted"
      >
        <Send size={18} aria-hidden="true" />
        Nộp bài
      </button>
    </section>
  );
}
