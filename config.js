// 고객별로 이 파일만 바꾸면 복제됩니다.
window.TEMPLATE_CONFIG = {
  brand: "온달ai앱공",
  eventTitle: "강사·소모임 안내·설문 데모",
  eventSubtitle: "링크 하나로 안내부터 설문까지 1분이면 끝나요",
  dateText: "일시 · 장소는 여기에 적어요",
  hostName: "운영자 이름",
  // 배포 후 실제 주소로 교체하면 안내 링크 복사에 반영됩니다.
  shareUrl: "",
  surveyEndpoint: "", // Google Apps Script 등 수집 주소. 비우면 이 기기에만 저장(데모)
  // 무코드 대안: Google Forms의 formResponse 주소와 entry.숫자 필드 매핑을 넣으면 시트로 바로 들어갑니다.
  googleForm: { action: "", fields: { satisfaction: "", nextTopic: "", contact: "" } },
  questions: [
    { id: "satisfaction", label: "오늘 어떠셨어요?", type: "choice", options: ["아주 좋았어요", "좋았어요", "보통이에요", "아쉬웠어요"] },
    { id: "nextTopic", label: "다음에 듣고 싶은 주제는요?", type: "choice", options: ["AI 활용", "앱 만들기", "SNS 홍보", "기타"] },
    { id: "contact", label: "문의 남기기 (선택)", type: "text", placeholder: "궁금한 점이나 연락처를 남겨주세요" }
  ]
};
