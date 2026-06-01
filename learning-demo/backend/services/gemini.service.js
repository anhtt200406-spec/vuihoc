import { GoogleGenerativeAI } from "@google/generative-ai";
import { buildChatbotPrompt, buildNextStepPrompt } from "../prompts/chatbotPrompt.js";

const FALLBACK_REPLY =
  "AI đang hơi bận một chút. Em vẫn có thể ôn lại phần quy đồng mẫu số trước nhé!";

const FALLBACK_NEXT_STEP = {
  nextTopic: "So sánh phân số khác mẫu",
  reason: "Đây là phần quan trọng giúp em chọn đáp án chắc hơn khi hai phân số có mẫu số khác nhau.",
  miniTask: "Trong 5 phút, em hãy quy đồng rồi so sánh 2/3 với 3/5 và 4/7 với 1/2.",
  encouragement: "Em đã hoàn thành nhiệm vụ hôm nay rồi. Mình chỉ cần luyện thêm một chút là nhớ chắc hơn."
};

function getModel() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "your_api_key_here") return null;

  const genAI = new GoogleGenerativeAI(apiKey);
  return genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-1.5-flash"
  });
}

export async function askChatbot({ message, lessonContext }) {
  const model = getModel();
  if (!model) return fallbackChatbotReply(message);

  try {
    const prompt = buildChatbotPrompt({ message, lessonContext });
    const result = await model.generateContent(prompt);
    return result.response.text().trim() || FALLBACK_REPLY;
  } catch (error) {
    console.error("Gemini chat error:", error);
    return FALLBACK_REPLY;
  }
}

export async function suggestNextStep(studentResult) {
  const model = getModel();
  if (!model) return buildFallbackNextStep(studentResult);

  try {
    const prompt = buildNextStepPrompt(studentResult);
    const result = await model.generateContent(prompt);
    const text = result.response.text().trim();
    return normalizeNextStep(JSON.parse(extractJson(text)));
  } catch (error) {
    console.error("Gemini next-step error:", error);
    return buildFallbackNextStep(studentResult);
  }
}

function fallbackChatbotReply(message) {
  const normalized = message.toLowerCase();
  if (normalized.includes("quy đồng")) {
    return "Quy đồng mẫu số là đưa hai phân số về cùng một mẫu số. Khi mẫu số giống nhau, em chỉ cần so sánh tử số. Ví dụ 2/3 và 3/5 có thể đổi thành 10/15 và 9/15, nên 2/3 lớn hơn.";
  }
  if (normalized.includes("2/3") && normalized.includes("3/5")) {
    return "Vì 2/3 = 10/15, còn 3/5 = 9/15. Hai phân số đã có cùng mẫu 15, nên mình so sánh 10 với 9. 10 lớn hơn 9, vậy 2/3 lớn hơn 3/5.";
  }
  if (normalized.includes("giải thích") || normalized.includes("dễ hơn")) {
    return "Mình hiểu đơn giản thế này nhé: muốn so sánh hai phân số khác mẫu, em đổi chúng về cùng mẫu trước. Sau đó phân số nào có tử số lớn hơn thì phân số đó lớn hơn. Mình làm chậm từng bước là được.";
  }
  return "Mình chỉ hỗ trợ em học bài thôi nhé. Em có muốn hỏi về bài Toán hôm nay không?";
}

function buildFallbackNextStep(studentResult) {
  if (studentResult.wrongAnswers?.length) {
    return {
      ...FALLBACK_NEXT_STEP,
      reason: "Em còn nhầm ở bước xử lý câu có phân số khác mẫu, nên mình ôn lại phần này trước nhé."
    };
  }
  return {
    nextTopic: "Luyện thêm so sánh phân số",
    reason: "Em đã làm tốt bài hôm nay, nên có thể luyện thêm để phản xạ nhanh hơn.",
    miniTask: "Trong 5 phút, em hãy tự tạo 2 cặp phân số rồi so sánh sau khi quy đồng mẫu số.",
    encouragement: "Kết quả của em rất ổn. Mình luyện thêm một chút để nhớ lâu hơn nhé!"
  };
}

function extractJson(text) {
  const match = text.match(/\{[\s\S]*\}/);
  return match ? match[0] : text;
}

function normalizeNextStep(value) {
  return {
    nextTopic: String(value.nextTopic || FALLBACK_NEXT_STEP.nextTopic),
    reason: String(value.reason || FALLBACK_NEXT_STEP.reason),
    miniTask: String(value.miniTask || FALLBACK_NEXT_STEP.miniTask),
    encouragement: String(value.encouragement || FALLBACK_NEXT_STEP.encouragement)
  };
}
