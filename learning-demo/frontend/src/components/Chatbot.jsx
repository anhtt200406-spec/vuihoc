import { Bot, Loader2, Send } from "lucide-react";
import { useState } from "react";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export default function Chatbot({ lesson }) {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Chào em, mình là Bạn Học AI. Em có thể hỏi mình về bài so sánh phân số hôm nay nhé."
    }
  ]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendMessage(event) {
    event.preventDefault();
    const trimmed = message.trim();
    if (!trimmed || loading) return;

    setMessages((current) => [...current, { role: "student", content: trimmed }]);
    setMessage("");
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          lessonContext: `${lesson.subject} - ${lesson.topic}`
        })
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Không thể gửi câu hỏi.");

      setMessages((current) => [...current, { role: "assistant", content: data.reply }]);
    } catch (err) {
      setError(
        err.message ||
          "AI đang hơi bận một chút. Em vẫn có thể ôn lại phần quy đồng mẫu số trước nhé!"
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="overflow-hidden rounded-lg border-2 border-vui-line bg-white shadow-vui">
      <div className="flex items-center gap-3 bg-vui-navy p-4 text-white">
        <div className="grid h-11 w-11 place-items-center rounded-lg bg-vui-yellow text-vui-ink">
          <Bot size={24} aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-bold">Bạn Học AI</h2>
          <p className="mt-1 inline-flex rounded-full bg-white px-3 py-1 text-sm font-bold text-vui-navy">
            Hỏi đáp ngắn về bài học
          </p>
        </div>
      </div>

      <div className="grid max-h-[420px] gap-3 overflow-y-auto bg-vui-cream p-4">
        {messages.map((item, index) => (
          <div
            key={`${item.role}-${index}`}
            className={[
              "max-w-[88%] rounded-lg border-2 p-3 text-sm font-medium leading-6",
              item.role === "student"
                ? "ml-auto border-vui-orange bg-orange-100 text-vui-ink"
                : "mr-auto border-vui-line bg-white text-vui-ink"
            ].join(" ")}
          >
            {item.content}
          </div>
        ))}
        {loading && (
          <div className="mr-auto inline-flex items-center gap-2 rounded-lg border-2 border-vui-line bg-white p-3 text-sm font-medium text-vui-ink">
            <Loader2 className="animate-spin" size={16} aria-hidden="true" />
            AI đang trả lời...
          </div>
        )}
        {error && (
          <div className="rounded-lg border-l-4 border-vui-yellow bg-white p-3 text-sm font-medium text-vui-ink">
            {error}
          </div>
        )}
      </div>

      <form onSubmit={sendMessage} className="flex border-t-2 border-vui-line">
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Ví dụ: Quy đồng mẫu số là gì?"
          className="min-h-12 flex-1 bg-white px-4 text-sm text-vui-ink outline-none focus:shadow-focus"
        />
        <button
          type="submit"
          disabled={loading}
          className="grid min-h-12 w-14 place-items-center bg-vui-orange text-white transition hover:bg-vui-orangeDark disabled:bg-vui-muted"
          aria-label="Gửi câu hỏi"
        >
          <Send size={18} aria-hidden="true" />
        </button>
      </form>
    </aside>
  );
}
