// 강연/세미나 샘플 — 피클 1차 카피 (agent-room #3)
window.TEMPLATE_CONFIG = {
  brand: "온달ai앱공",
  eventTitle: "AI 실무 특강 · 1초 입장 & 후기",
  eventSubtitle: "링크 하나로 안내부터 후기까지 1분이면 끝나요",
  dateText: "일시 · 장소는 여기에 적어요",
  hostName: "강사 이름",
  shareUrl: "",
  surveyEndpoint: "",
  googleForm: { action: "", fields: {} },
  questions: [
    { id: "bestPart", label: "오늘 가장 도움 된 파트는요?", type: "choice", options: ["자동화", "프롬프트", "사례"] },
    { id: "nextTopic", label: "다음 특강 희망 주제는요?", type: "choice", options: ["AI 활용", "앱 만들기", "SNS 홍보", "기타"] },
    { id: "contact", label: "맞춤 도입·외주 문의 남기기 (연락처 선택)", type: "text", placeholder: "궁금한 점이나 연락처를 남겨주세요" }
  ]
};
