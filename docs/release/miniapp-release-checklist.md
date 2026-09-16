# 미니앱(앱인토스) 출시 체크리스트

설계 [`../superpowers/specs/2026-08-25-apps-in-toss-miniapp-design.md`](../superpowers/specs/2026-08-25-apps-in-toss-miniapp-design.md)가
"계획 5(출시)"라고 부른 자리다. 웹의 [`pre-deployment-checklist.md`](pre-deployment-checklist.md)는
로그인·프리미엄 소유 상태를 다루므로 미니앱에는 맞지 않는다.

기준: [비게임 출시 가이드](https://developers-apps-in-toss.toss.im/checklist/app-nongame) (2026-09-16 대조).

## 1. 로컬에서 닫히는 것

```bash
./node_modules/.bin/tsc --noEmit && ./node_modules/.bin/vitest run
./node_modules/.bin/tsc --noEmit -p miniapp/tsconfig.json
./node_modules/.bin/vitest run --root miniapp
cd miniapp && rm -rf node_modules/.vite && npm run build
```

- [x] 웹 무회귀 — `tsc` 무출력, `vitest` 575개 (2026-09-16)
- [x] 미니앱 — `tsc` 무출력, `vitest` 33개
- [x] `vite build && ait build` — `dist`에 서체 3종·클래식 78장, 프리미엄 아트 없음(T11), `arcatarot.ait` 5.5MB
- [x] 압축 해제 크기 6.7MB (한도 100MB)
- [x] `vite preview`(4180)에서 홈·드로우·결과·도감 렌더. 바탕 `rgb(20,17,13)`, 번들 아트 로드, 나눔명조 적용
- [x] `eval`·외부 도메인 이동·SSR·비HTTPS 없음. 프리미엄 아트는 `https://arca.realm.ai.kr`의 `<img>`이지 이동이 아니다
- [x] 진입 즉시 바텀시트·자사 앱 설치 유도 없음
- [x] 제스처 확대·축소 비활성 — `index.html` viewport `maximum-scale=1.0, user-scalable=no`
- [x] 뒤로가기 — 내부 화면(드로우·결과·도감)에서 `backEvent`로 홈, 홈에서는 리스너를 두지 않아 기본 동작(종료). `App.tsx`

`vite preview`에는 AIT 브리지가 없어 `Storage`가 실패하고 저장이 무시된다(새로고침 후
횟수가 줄지 않는다). 코드가 아니라 관측 환경이다. 저장은 devtools를 붙인 dev 서버나
실기기에서 본다.

## 2. 실기기 QR 테스트에서만 닫히는 것

콘솔에 번들을 올리고 `bundle_test_push`로 QR을 받아 토스앱에서 본다.

- [ ] **U6** — `SafeAreaInsets` 오류가 실기기에서도 나는지. 로컬 브라우저에서는 브리지가 없어 항상 난다
- [ ] 토스 내비바 뒤로가기·안드로이드 백버튼 — 결과·도감에서 홈으로, 홈에서 종료
- [ ] 종료 후 재접속 시 남은 횟수·일지·도감 유지 (`Storage`)
- [ ] 프리미엄 3종 아트가 운영 사이트에서 내려오고, 오프라인이면 이름으로 후퇴
- [ ] 결과 화면 카드 롱프레스 저장이 막히는지 (`art-guard`)

## 3. 알고 넘기는 위험

**"미니앱 테마는 라이트 모드로 구현돼 있어요"** — 브랜드 스킨은 어두운 바탕이다.
2026-09-16에 **어두운 스킨을 유지하고 검수로 확인**하기로 했다. 반려되면 그때
라이트 스킨 계획을 세운다. 토큰 전체를 다시 정해야 하는 일이라 미리 하지 않는다.

**자체 뒤로가기 버튼** — 화면 안의 `돌아가기`·`처음으로`는 CTA이지 내비바 뒤로가기의
복제가 아니라고 본다. 검수가 "동시에 보이는 뒤로가기"로 읽으면 그때 뺀다.

**`getAnonymousKey` 미사용** — 설계 §3.2는 식별키를 말하지만 1차 기록은 `Storage`만으로
닫힌다. 계정 이전은 2차(계획 6)의 일이다.

## 4. 콘솔 (2026-09-16 조회)

- 워크스페이스 `LikePebble`(65521), 미니앱 `아르카 타로`(61348), 생활>콘텐츠>운세, `PREPARE`
- 번들 등록 0건, 검수 중 0건
- `reviewRequestDecision: ALLOWED` — 번들 검수 요청은 가능
- **`releaseDecision: WORKSPACE_TERMS_AGREEMENT_REQUIRED`** — 제휴 약관 동의가 없으면
  검수를 통과해도 출시 버튼이 안 눌린다. MCP로는 못 하고 **콘솔 웹에서 대표관리자가**
  동의한다
- 주요기능 미등록(`requiresFeatureRegistration`) — 비필수. 검수 요청에 `featureList`로 함께 낼 수 있다

## 5. 순서

1. 콘솔 웹에서 제휴 약관 동의 (사람이 한다)
2. `bundle_upload` → `bundle_upload_complete` → `bundle_test_push`로 QR
3. §2 항목을 실기기에서 닫는다
4. 릴리즈 노트 등록 → `bundle_submit_review`
5. 검수 통과 후 콘솔 웹 "출시하기". **SDK 3.x 번들은 2.x로 되돌릴 수 없다**

광고(계획 4)는 이 체크리스트 밖이다. 붙이면 가이드의 "인앱 광고" 절을 여기에 더한다.
