// 소모임/동호회 샘플 — 문구 안의 **강조** 표기는 굵게 표시됩니다.
window.TEMPLATE_CONFIG = {
  brand: "온달ai앱공",
  eyebrow: "이번 주 모임 안내",
  eventTitle: "우리 모임, 함께 정해요",
  eventSubtitle: "여러분의 한마디가 다음 모임을 만듭니다.",
  intro: [
    "이번 주도 함께해 주셔서 감사해요.",
    "참석 여부와 선호 시간대, 함께하고 싶은 활동을 알려주세요. **여러분의 의견**으로 다음 모임이 정해집니다. 1분이면 충분해요."
  ],
  durationText: "약 1분 소요",
  anonymousText: "익명 참여 가능",
  badgeText: "편하게, 솔직하게",
  dateText: "일시 · 장소는 여기에 적어요",
  hostName: "운영자 이름",
  startLabel: "의견 남기러 가기",
  submitLabel: "의견 보내기",
  thanksTitle: "함께해 주셔서 감사합니다",
  thanksMessage: [
    "보내 주신 의견이 잘 도착했어요.",
    "모인 의견을 모아 다음 모임 안내로 다시 찾아뵐게요. 그때 또 만나요."
  ],
  thanksSign: "— 운영자 드림",
  shareUrl: "",
  surveyEndpoint: "",
  googleForm: { action: "", fields: {} },
  questions: [
    { id: "attend", kicker: "첫 번째 이야기", label: "이번 주 모임, 참석하시나요?",
      hint: "아직 모르겠어도 괜찮아요. 지금 마음을 골라 주세요.",
      type: "choice", options: ["참석해요", "못 가요", "아직 몰라요"] },
    { id: "timeSlot", kicker: "두 번째 이야기", label: "어느 시간대가 가장 편하세요?",
      type: "choice", options: ["오전", "오후", "저녁"] },
    { id: "mood", kicker: "세 번째 이야기", label: "지난 모임은 어떠셨어요?",
      type: "choice", options: ["아주 좋았어요", "좋았어요", "보통이에요", "조금 아쉬웠어요"] },
    { id: "activity", kicker: "네 번째 이야기", label: "함께하고 싶은 활동이 있다면요?",
      hint: "떠오르는 대로 편하게 적어 주세요.",
      type: "text", optional: true, placeholder: "예) 같이 산책하고 카페 가요" },
    { id: "contact", kicker: "마지막 이야기", label: "건의나 남기고 싶은 말이 있나요? (선택)",
      type: "text", optional: true, placeholder: "자유롭게 남겨주세요" }
  ]
};
