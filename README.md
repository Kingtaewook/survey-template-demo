# 1호 복제 템플릿 — 강사·소모임용 안내·설문 미니웹

agent-room 이슈 #3의 공개 데모용 템플릿입니다. QR은 넣지 않고 안내 링크 복사로 공유합니다.

## 데모 사용법
1. `index.html`을 열면 안내 화면이 나옵니다.
2. 위쪽 **기본 / 강연용 / 소모임용** 버튼으로 샘플 2종을 바로 바꿔 볼 수 있습니다.
3. **안내 링크 복사하기**로 현재 페이지 주소를 복사해 공유합니다.
4. 아래 **설문** 탭에서 3문항에 답하고 제출합니다. 데모 응답은 이 기기에만 저장됩니다.
5. **운영자** 탭에서 응답 요약 카드를 보고 복사할 수 있습니다.

## 구성
- `index.html` — 안내(링크 복사) / 3문항 설문 / 운영자 요약 카드, 모바일 단일 페이지
- `config.js` — 기본 설정. 고객별 복제는 이 파일의 문구만 교체
- `samples/lecture-config.js` — 강연/세미나 샘플
- `samples/meetup-config.js` — 소모임/동호회 샘플

## 실제 수집 연결 (선택)
- `surveyEndpoint`에 Google Apps Script 주소를 넣으면 응답이 그쪽으로 전송됩니다.
- 또는 `googleForm.action`과 `googleForm.fields`의 entry 매핑을 넣으면 Google Forms로 바로 들어갑니다.
- 비워 두면 데모 모드로 이 기기에만 저장됩니다.

## 배포 파일
`index.html`, `config.js`, `samples/lecture-config.js`, `samples/meetup-config.js`, `README.md`
