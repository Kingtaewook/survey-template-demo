// 고객별로 이 파일만 바꾸면 복제됩니다.
// 문구 안의 **강조** 표기는 굵게 표시됩니다.
window.TEMPLATE_CONFIG = {
  brand: "온달ai앱공",
  eyebrow: "함께한 시간, 다음을 위한 이야기",
  eventTitle: "오늘 함께해 주셔서 감사해요",
  eventSubtitle: "여러분의 솔직한 이야기가 다음 만남을 준비하는 데 큰 도움이 됩니다.",
  intro: [
    "어떤 순간이 가장 마음에 남았나요?",
    "좋았던 점과 아쉬웠던 점, 그리고 다음에 바라는 변화를 들려주세요. **여러분의 솔직한 이야기**가 다음 만남을 준비하는 데 큰 도움이 됩니다. 편안한 마음으로 참여해 주세요."
  ],
  durationText: "약 2~3분 소요",
  anonymousText: "익명 참여 가능",
  badgeText: "편하게, 솔직하게",
  dateText: "일시 · 장소는 여기에 적어요",
  hostName: "운영자 이름",
  startLabel: "이야기 남기러 가기",
  submitLabel: "이야기 보내기",
  thanksTitle: "함께해 주셔서 감사합니다",
  thanksMessage: [
    "보내 주신 이야기가 잘 도착했어요.",
    "한 분 한 분의 목소리를 소중히 읽고, 다음 만남에 꼭 반영할게요. 또 만나요."
  ],
  thanksSign: "— 운영자 드림",
  // 배포 후 실제 주소로 교체하면 안내 링크 복사에 반영됩니다.
  shareUrl: "",
  surveyEndpoint: "", // Google Apps Script 등 수집 주소. 비우면 이 기기에만 저장(데모)
  // 무코드 대안: Google Forms의 formResponse 주소와 entry.숫자 필드 매핑을 넣으면 시트로 바로 들어갑니다.
  googleForm: { action: "", fields: { overall: "", bestMoment: "", nextTopic: "", change: "", contact: "" } },
  questions: [
    { id: "overall", kicker: "첫 번째 이야기", label: "오늘, 어떠셨어요?",
      hint: "가장 가까운 마음을 골라 주세요. 정답은 없어요.",
      type: "choice", options: ["아주 좋았어요", "좋았어요", "보통이에요", "조금 아쉬웠어요"] },
    { id: "bestMoment", kicker: "두 번째 이야기", label: "어떤 순간이 가장 마음에 남았나요?",
      hint: "짧아도 괜찮아요. 떠오르는 장면 하나만 적어 주세요.",
      type: "text", optional: true, placeholder: "예) 마지막에 다 같이 웃었던 그 순간이요" },
    { id: "nextTopic", kicker: "세 번째 이야기", label: "다음에는 어떤 이야기가 듣고 싶으세요?",
      type: "choice", options: ["AI 활용", "앱 만들기", "SNS 홍보", "아직 모르겠어요"] },
    { id: "change", kicker: "네 번째 이야기", label: "아쉬웠던 점이나 바라는 변화가 있다면요?",
      hint: "솔직하게 말씀해 주실수록 다음이 더 좋아져요.",
      type: "text", optional: true, placeholder: "편하게 적어 주세요. 익명으로 전해져요" },
    { id: "contact", kicker: "마지막 이야기", label: "문의나 남기고 싶은 말이 있나요? (선택)",
      hint: "답변을 원하시면 연락처를 함께 남겨 주세요.",
      type: "text", optional: true, placeholder: "궁금한 점이나 연락처를 남겨주세요" }
  ]
};
