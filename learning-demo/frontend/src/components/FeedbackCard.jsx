import { Brain, CheckCircle2, Loader2 } from "lucide-react";

export default function FeedbackCard({
  questions,
  answers,
  score,
  nextStep,
  nextStepLoading,
  nextStepError,
  onAskNextStep
}) {
  return (
    <section className="grid gap-4 lg:grid-cols-[1fr_0.8fr]">
      <article className="rounded-lg border-2 border-vui-line bg-white p-6 shadow-vui md:p-8">
        <p className="text-sm font-semibold text-vui-green">Kết quả</p>
        <h2 className="mt-2 text-3xl font-bold text-vui-ink">
          Em làm đúng {score}/{questions.length} câu rồi. Rất tốt!
        </h2>
        <p className="mt-3 max-w-3xl font-medium text-vui-ink">
          Mình cùng xem lại từng câu để nhớ chắc hơn nhé. Câu nào chưa đúng chỉ là dấu hiệu
          cho mình biết nên ôn phần nào tiếp theo.
        </p>

        <div className="mt-6 grid gap-3">
          {questions.map((item, index) => {
            const correct = answers[item.id] === item.correctAnswer;
            return (
              <div key={item.id} className="rounded-lg border-2 border-vui-line bg-white p-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className={correct ? "text-vui-green" : "text-vui-orange"}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-bold text-vui-ink">
                      Câu {index + 1}: {correct ? "Đúng" : "Mình xem lại một chút nhé"}
                    </p>
                    <p className="mt-1 text-sm font-medium leading-6 text-vui-ink">{item.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </article>

      <aside className="rounded-lg border-2 border-vui-line bg-vui-cream p-6 shadow-vui md:p-8">
        <div className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-vui-yellow text-vui-ink">
            <Brain size={28} aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-semibold text-vui-orange">AI gợi ý</p>
            <h3 className="text-2xl font-bold text-vui-ink">Ôn gì tiếp theo?</h3>
          </div>
        </div>

        <button
          type="button"
          onClick={onAskNextStep}
          disabled={nextStepLoading}
          className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-vui-red px-5 py-3 text-sm font-bold text-white shadow-vui transition hover:bg-vui-orangeDark disabled:cursor-wait disabled:bg-vui-muted"
        >
          {nextStepLoading ? <Loader2 className="animate-spin" size={18} /> : <Brain size={18} />}
          AI gợi ý em nên ôn gì tiếp theo
        </button>

        {nextStepError && (
          <p className="mt-4 rounded-lg border-l-4 border-vui-yellow bg-white p-4 text-sm font-medium text-vui-ink">
            {nextStepError}
          </p>
        )}

        {nextStep && (
          <div className="mt-6 grid gap-3">
            <InfoRow label="Nội dung cần ôn" value={nextStep.nextTopic} />
            <InfoRow label="Lý do" value={nextStep.reason} />
            <InfoRow label="Nhiệm vụ 5 phút" value={nextStep.miniTask} />
            <InfoRow label="Lời động viên" value={nextStep.encouragement} />
          </div>
        )}
      </aside>
    </section>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="rounded-lg border-2 border-vui-line bg-white p-4">
      <p className="text-xs font-semibold text-vui-orange">{label}</p>
      <p className="mt-1 text-sm leading-6 text-vui-ink">{value}</p>
    </div>
  );
}
