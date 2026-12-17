# 1호 복제 템플릿 — 강사·소모임용 안내·설문 미니웹

agent-room 이슈 #3의 공개 데모용 템플릿입니다. QR은 넣지 않고 안내 링크 복사로 공유합니다.
'청비아 2기 설문'처럼 따뜻한 제목·감성 안내 문구·소요 시간/익명 안내·감사 인사까지 갖춘 완성형 설문 페이지입니다.

## 데모 사용법
1. `index.html`을 열면 히어로 첫 화면(제목, 안내 문구, 소요 시간·익명 배지, 시작 버튼)이 나옵니다.
2. 아래쪽 **기본 / 강연용 / 소모임용** 버튼으로 샘플 3종을 바로 바꿔 볼 수 있습니다.
3. **이야기 남기러 가기**를 누르면 질문이 한 화면에 하나씩, 진행률 바와 함께 나옵니다. 선택형은 고르면 자동으로 다음으로 넘어갑니다.
4. 마지막 질문까지 답하면 감사 화면이 나옵니다. 데모 응답은 이 기기에만 저장됩니다.
5. 주소 뒤에 `?admin=1`을 붙이면 **운영자** 탭과 샘플 전환 버튼이 나타나고, 그 탭에서 응답 요약 카드를 보고 복사할 수 있습니다.

## 구성
- `index.html` — 히어로 / 한 문항씩 설문(진행률 바) / 감사 화면 / 운영자 요약, 모바일 먼저 단일 페이지
- `config.js` — 기본 설정. 고객별 복제는 이 파일의 문구만 교체
- `samples/lecture-config.js` — 강연/세미나 샘플
- `samples/meetup-config.js` — 소모임/동호회 샘플

## 문구 바꾸는 법 (config.js)
- `eyebrow` 작은 배지, `eventTitle` 큰 제목, `intro` 안내 문단 배열 (`**강조**` 표기는 굵게 표시)
- `durationText` 소요 시간, `anonymousText` 익명 안내, `badgeText` 추가 배지
- `startLabel` 시작 버튼, `submitLabel` 제출 버튼
- `thanksTitle` / `thanksMessage` / `thanksSign` 감사 화면
- `questions` 질문 배열: `type: "choice"`(선택형) 또는 `"text"`(주관식), `kicker`·`hint`·`optional`(선택 문항) 지원

## 실제 수집 연결 (선택)
- `surveyEndpoint`에 Google Apps Script 주소를 넣으면 응답이 그쪽으로 전송됩니다.
- 또는 `googleForm.action`과 `googleForm.fields`의 entry 매핑을 넣으면 Google Forms로 바로 들어갑니다.
- 비워 두면 데모 모드로 이 기기에만 저장됩니다.

## 배포 파일
`index.html`, `config.js`, `samples/lecture-config.js`, `samples/meetup-config.js`, `README.md`
