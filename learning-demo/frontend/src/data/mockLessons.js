export const mockLesson = {
  studentName: "Minh Anh",
  grade: 5,
  subject: "Toán lớp 5",
  topic: "So sánh phân số",
  liveStatus: "Em vừa hoàn thành buổi học live",
  minutes: 5,
  progressLabel: "Nhiệm vụ ngắn hôm nay",
  questions: [
    {
      id: "q1",
      question: "Phân số nào lớn hơn?",
      options: ["2/3", "3/5", "Bằng nhau", "Không so sánh được"],
      correctAnswer: "2/3",
      explanation:
        "2/3 lớn hơn 3/5 vì khi quy đồng, 2/3 = 10/15 còn 3/5 = 9/15."
    },
    {
      id: "q2",
      question: "Muốn so sánh hai phân số khác mẫu, em nên làm gì trước?",
      options: [
        "Cộng hai tử số",
        "Quy đồng mẫu số",
        "Nhân hai mẫu số",
        "Trừ hai phân số"
      ],
      correctAnswer: "Quy đồng mẫu số",
      explanation:
        "Khi hai phân số khác mẫu, mình nên quy đồng mẫu số để đưa về cùng mẫu rồi so sánh tử số."
    },
    {
      id: "q3",
      question: "Phân số nào bằng 1/2?",
      options: ["2/4", "3/4", "1/3", "4/5"],
      correctAnswer: "2/4",
      explanation:
        "2/4 bằng 1/2 vì cả tử số và mẫu số của 2/4 cùng chia được cho 2."
    }
  ],
  sampleQuestions: [
    "Quy đồng mẫu số là gì?",
    "Vì sao 2/3 lớn hơn 3/5?",
    "Giải thích dễ hơn được không?"
  ]
};
