// 강연/세미나 샘플 — 문구 안의 **강조** 표기는 굵게 표시됩니다.
window.TEMPLATE_CONFIG = {
  brand: "온달ai앱공",
  eyebrow: "AI 실무 특강 후기",
  eventTitle: "오늘 강의, 어떠셨어요?",
  eventSubtitle: "여러분의 후기가 다음 강의를 더 좋게 만듭니다.",
  intro: [
    "어떤 내용이 가장 마음에 남았나요?",
    "좋았던 점과 아쉬웠던 점, 다음 강의에 바라는 주제를 들려주세요. **여러분의 솔직한 후기**가 다음 강의를 준비하는 데 큰 도움이 됩니다. 편안한 마음으로 참여해 주세요."
  ],
  durationText: "약 2~3분 소요",
  anonymousText: "익명 참여 가능",
  badgeText: "편하게, 솔직하게",
  dateText: "일시 · 장소는 여기에 적어요",
  hostName: "강사 이름",
  startLabel: "후기 남기러 가기",
  submitLabel: "후기 보내기",
  thanksTitle: "함께해 주셔서 감사합니다",
  thanksMessage: [
    "보내 주신 후기가 잘 도착했어요.",
    "오늘 나눈 이야기가 일상에 작은 도움이 되길 바라요. 다음 강의에서 또 만나요."
  ],
  thanksSign: "— 강사 드림",
  shareUrl: "",
  surveyEndpoint: "",
  googleForm: { action: "", fields: {} },
  questions: [
    { id: "bestPart", kicker: "첫 번째 이야기", label: "오늘 가장 도움 된 파트는 무엇이었나요?",
      hint: "가장 먼저 떠오르는 걸 골라 주세요.",
      type: "choice", options: ["자동화", "프롬프트", "실전 사례", "질의응답"] },
    { id: "takeaway", kicker: "두 번째 이야기", label: "오늘 바로 써먹어 보고 싶은 게 있다면요?",
      hint: "짧아도 괜찮아요. 한 가지만 적어 주세요.",
      type: "text", optional: true, placeholder: "예) 회의록 자동 정리부터 해보려고요" },
    { id: "pace", kicker: "세 번째 이야기", label: "강의 속도와 난이도는 어떠셨어요?",
      type: "choice", options: ["딱 좋았어요", "조금 빨랐어요", "조금 느렸어요", "어려웠어요"] },
    { id: "nextTopic", kicker: "네 번째 이야기", label: "다음 강의에서 듣고 싶은 주제는요?",
      type: "choice", options: ["AI 활용", "앱 만들기", "SNS 홍보", "아직 모르겠어요"] },
    { id: "contact", kicker: "마지막 이야기", label: "맞춤 도입·외주 문의가 있다면 남겨 주세요 (선택)",
      hint: "답변을 원하시면 연락처를 함께 남겨 주세요.",
      type: "text", optional: true, placeholder: "궁금한 점이나 연락처를 남겨주세요" }
  ]
};
