// 소모임/동호회 샘플 — 피클 1차 카피 (agent-room #3)
window.TEMPLATE_CONFIG = {
  brand: "온달ai앱공",
  eventTitle: "이번 주 모임 안내 & 10초 투표",
  eventSubtitle: "링크 하나로 안내 확인부터 투표까지 끝나요",
  dateText: "일시 · 장소는 여기에 적어요",
  hostName: "운영자 이름",
  shareUrl: "",
  surveyEndpoint: "",
  googleForm: { action: "", fields: {} },
  questions: [
    { id: "attend", label: "이번 주 참석하시나요?", type: "choice", options: ["참석해요", "못 가요", "아직 몰라요"] },
    { id: "timeSlot", label: "선호 시간대는요?", type: "choice", options: ["오전", "오후", "저녁"] },
    { id: "contact", label: "건의·함께하고 싶은 활동", type: "text", placeholder: "자유롭게 남겨주세요" }
  ]
};
