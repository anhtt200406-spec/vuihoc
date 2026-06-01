import { ArrowRight, Clock3, Target } from "lucide-react";

export default function LessonCard({ lesson, onStart, started }) {
  return (
    <section className="grid gap-4 md:grid-cols-[1.4fr_0.8fr]">
      <article className="sky-pattern relative overflow-hidden rounded-lg p-6 text-white shadow-vui md:p-8">
        <div className="absolute inset-0 bg-vui-navy/15" />
        <div className="pointer-events-none absolute right-8 top-8 hidden h-20 w-20 rounded-full bg-vui-yellow/50 blur-sm md:block" />
        <div className="pointer-events-none absolute bottom-0 right-0 h-28 w-56 rounded-tl-full bg-vui-orange/70" />

        <div className="relative z-10 mb-8 flex items-start justify-between gap-4">
          <div>
            <p className="mb-2 inline-flex rounded-full bg-vui-navy px-4 py-2 text-sm font-bold text-white">
              Bài học hôm nay
            </p>
            <h1 className="max-w-3xl text-4xl font-bold leading-tight [text-shadow:0_3px_10px_rgba(0,79,115,0.5)] md:text-5xl">
              Chào {lesson.studentName}, hôm nay mình ôn 5 phút nhé!
            </h1>
          </div>
          <Target className="hidden text-vui-yellow drop-shadow md:block" size={42} aria-hidden="true" />
        </div>

        <div className="relative z-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border-2 border-vui-yellow bg-vui-navy p-5 text-white shadow-vui">
            <p className="inline-flex rounded-full bg-vui-yellow px-3 py-1 text-sm font-bold text-vui-ink">
              Chủ đề
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-snug text-white">
              {lesson.subject} - {lesson.topic}
            </h2>
          </div>
          <div className="rounded-lg border-2 border-white bg-vui-cream p-5 text-vui-ink shadow-vui">
            <p className="inline-flex rounded-full bg-vui-green px-3 py-1 text-sm font-bold text-white">
              Trạng thái
            </p>
            <p className="mt-3 text-lg font-bold leading-snug text-vui-ink">{lesson.liveStatus}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onStart}
          className="relative z-10 mt-8 inline-flex min-h-12 items-center gap-3 rounded-full bg-vui-red px-6 py-3 text-sm font-bold text-white shadow-vui transition hover:bg-vui-orangeDark"
        >
          {started ? "Xem nhiệm vụ 5 phút" : "Bắt đầu nhiệm vụ 5 phút"}
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </article>

      <aside className="rounded-lg border-2 border-vui-line bg-white p-6 shadow-vui md:p-8">
        <div className="mb-6 flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-lg bg-vui-yellow text-vui-ink">
            <Clock3 size={28} aria-hidden="true" />
          </div>
          <div>
            <p className="text-sm font-bold text-vui-orange">Tiến độ 5 phút</p>
            <p className="text-2xl font-bold text-vui-ink">{lesson.progressLabel}</p>
          </div>
        </div>
        <div className="h-4 rounded-full bg-vui-skyLight">
          <div className="h-4 w-1/3 rounded-full bg-vui-green" />
        </div>
        <p className="mt-4 text-sm font-bold leading-6 text-vui-ink">
          Chỉ cần làm 3 câu ngắn. Sau đó em sẽ biết phần nào nên ôn tiếp theo.
        </p>
      </aside>
    </section>
  );
}
