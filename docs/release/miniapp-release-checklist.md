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
- [x] 미니앱 — `tsc` 무출력, `vitest` 38개
- [x] `vite build && ait build` — `dist`에 서체 3종·클래식 78장·히어로·워드마크, 프리미엄 아트 없음(T11), `arcatarot.ait` 6.3MB
- [x] 압축 해제 크기 7.3MB (한도 100MB)
- [x] `vite preview`(4180)에서 홈 렌더 — 라이트 기본 `rgb(247,242,232)`, `btn-gold`, 히어로·워드마크 로드. **브리지 없는 환경에서 `Storage`가 동기로 던지는 경우를 이 preview가 잡았다**(`useTheme`, 2026-09-16 수정) — dev 서버의 devtools 목으로는 안 보인다
- [x] devtools dev 서버(3300)에서 11화면 한 바퀴: 홈 → 리딩 → 주제 → 드로우(셔플 2사이클 → 부채꼴 ±36° → 가챠 → 플립) → 결과 → 컬렉션 → 덱 → 카드 → MY → 테마 전환(다크로 바꾸고 새로고침해도 유지) → 일별 기록 → 일기 저장
- [x] `eval`·외부 도메인 이동·SSR·비HTTPS 없음. 프리미엄 아트는 `https://arca.realm.ai.kr`의 `<img>`이지 이동이 아니다
- [x] 진입 즉시 바텀시트·자사 앱 설치 유도 없음
- [x] 제스처 확대·축소 비활성 — `index.html` viewport `maximum-scale=1.0, user-scalable=no`
- [x] 뒤로가기 — 스택이 쌓였을 때만 `backEvent`로 하나 걷고, 루트(탭 화면)에서는 리스너를 두지 않아 기본 동작(종료). `App.tsx`
- [x] 라이트 모드 기본 — 2026-09-16 웹 동형 재구성에서 라이트가 기본이 됐다. §3의 "알고 넘기는 위험"에서 라이트 항목은 닫혔다

`vite preview`에는 AIT 브리지가 없어 `Storage`가 실패하고 저장이 무시된다(새로고침 후
횟수가 줄지 않는다). 코드가 아니라 관측 환경이다. 저장은 devtools를 붙인 dev 서버나
실기기에서 본다.

## 2. 실기기 QR 테스트에서만 닫히는 것

콘솔에 번들을 올리고 `bundle_test_push`로 QR을 받아 토스앱에서 본다.

- [x] ~~**U6** `SafeAreaInsets` 오류~~ — TDS 프로바이더를 걷어내면서 사라졌다(2026-09-16). 안전 영역은 웹과 같이 `env()`로 받는다
- [ ] 토스 내비바 뒤로가기·안드로이드 백버튼 — 내부 화면에서 한 단계 뒤로, 탭 화면(홈·컬렉션·MY)에서 종료
- [ ] 종료 후 재접속 시 남은 횟수·일지·도감 유지 (`Storage`)
- [ ] 프리미엄 3종 아트가 운영 사이트에서 내려오고, 오프라인이면 이름으로 후퇴
- [ ] 결과 화면 카드 롱프레스 저장이 막히는지 (`art-guard`)

## 3. 알고 넘기는 위험

~~**"미니앱 테마는 라이트 모드로 구현돼 있어요"**~~ — **닫힘(2026-09-16).** 웹 동형
재구성([계획](../superpowers/plans/2026-09-16-miniapp-web-parity.md))에서 라이트가
기본이 되고 다크는 MY에서 사용자가 고른다.

**워드마크 `arca-logo.webp`** — 어두운 후광이 구워진 자산이라 라이트 바탕에서 검은
칩처럼 보인다. 라이트용 로고 자산이 필요하다(아트 파이프라인의 일).

**자체 뒤로가기 링크** — 웹과 같은 `FlowHeader`의 `‹ 홈`·`‹ 리딩` 텍스트 링크가
토스 내비바 뒤로가기와 함께 보인다. 검수가 "동시에 보이는 뒤로가기"로 읽으면 그때 뺀다.

**`getAnonymousKey` 미사용** — 설계 §3.2는 식별키를 말하지만 1차 기록은 `Storage`만으로
닫힌다. 계정 이전은 2차(계획 6)의 일이다.

## 4. 콘솔 (2026-09-16 조회, 출시 전 기록)

2026-12-13 갱신. 인앱 광고 화면에서 첫 출시일을 2026-09-27로 확인했다. 아래는 첫 출시 전 상태다. 새 배너를 포함한 번들의 검토 기록은 §7에 있다.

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

~~광고(계획 4)는 이 체크리스트 밖이다.~~ → 2026-12-13 배너 연동으로 아래 검증을 추가한다.

## 6. 인앱 광고

- [x] [배치 지침](https://developers-apps-in-toss.toss.im/guide/monetization/in-app-ad)에 따라 스크롤하는 한 장 결과에서 카드명과 해석 사이에 리스트형 배너 하나를 둔다. 새 리딩과 다시 보기 모두 적용한다. 독립 앱 전용 후원, Google 광고 ID, 전면형과 보상형은 포함하지 않는다.
- [x] [WebView 배너 SDK](https://developers-apps-in-toss.toss.im/documentation/common/monetization/iaa/web-banner)와 설치된 web-framework 3.1.1의 타입을 대조했다. 모의 호스트를 사용한 [390px 화면](mobile-qa/toss-inline-preview.png)에서 전체 폭, 카드 확대와 일기 입력 중 숨김, 광고 없음과 운영 ID 누락 시 공간 회수를 확인했다. 미지원, 실패, 8초 무응답 시 광고 없이 계속한다.
- [x] 2026-12-13 00:20 KST LikePebble의 [아르카 타로 인앱 광고](https://apps-in-toss.toss.im/workspace/65521/mini-app/arcatarot/placement-group/list?tab=adUnitGroup&groupId=ait.v2.live.fdb78de5645f4112)에 ‘아르카 타로 리딩 결과 본문 배너’를 등록했다. 광고 종류는 문구 강조, 콘솔 상세 주소의 그룹 값은 `ait.v2.live.fdb78de5645f4112`다. 최초 확인 시 구글 반영 중이며 콘솔 안내상 최대 2시간이 걸릴 수 있다.
- [ ] 구글 반영 후 상세 정보의 광고 그룹 ID와 빌드 설정을 대조하고 활성 상태를 확인한다. 2026-12-26부터 자연 유입 방문자 500명이 필요하다. 2026-12-13 콘솔 집계는 누적 4명이었다.
- [x] QR 검증용으로 `cd miniapp && ./node_modules/.bin/vite build --mode ad-test && ../node_modules/.bin/ait build`를 실행한다. 이 번들은 `ait-ad-test-banner-id`를 사용한다. QA용 파일은 출시용과 구분한다. 테스트 번들을 업로드하고 콘솔에서 받은 QR이 해당 배포 ID로 연결되는지 판독했다.
- [ ] 토스 실기기에서 테스트 광고 렌더링, 노출, 스크롤, 닫기와 재진입을 확인한다.
- [x] 콘솔 상세 주소의 그룹 값을 `miniapp/.env.production.local`의 `VITE_TOSS_BANNER_GROUP_ID`로 지정하고 `npm --workspace miniapp run build`를 실행했다. 다른 빌드 환경에서는 같은 값을 설정한다. 운영용 `arcatarot.ait`와 테스트용 `arcatarot-ad-test.ait`의 내부 JavaScript에서 각 ID가 분리됐음을 확인했다. 운영 빌드는 ID가 없거나 테스트·AdMob ID면 광고 자리를 만들지 않는다. 실제 광고로 테스트하지 않는다.

## 7. 토스 버전 등록 및 검토 현황

2026-12-13 KST 사용자가 토스판 테스트·운영 번들 등록과 검수 요청, ~~승인 후 자동 출시~~를 허용했다. → 이후 사용자가 직접 출시하기로 변경해 승인 확인과 출시 예약을 껐다. [LikePebble의 아르카 타로 앱 출시 화면](https://apps-in-toss.toss.im/workspace/65521/mini-app/arcatarot/app-build)에서 확인한 기록이다.

| 버전 | 용도 | 배포 ID | 상태 |
|---|---|---|---|
| `20260917-2` | 이전 버전 | — | 2026-09-27부터 공개 중 |
| `20261213-3` | 테스트 광고 QR 전용 | `01a26ac4-b4b4-7b2a-b65f-cb0a5370541d` | 등록 완료. 검토·출시 대상에서 제외 |
| `20261213-4` | 결과 본문 배너 운영용 | `01a26ad7-9cd7-71e6-a906-37b95a90c6f2` | 00:34 검토 요청 접수. 콘솔에 검토 중 표시 |

- 두 버전 모두 SDK 3.1.1이다. 두 파일의 배포 ID를 콘솔 QR 링크와 대조했다. 운영용 검토 요청 시 기존 스크린샷을 유지했다. 토스의 결과 안내 예상 기간은 영업일 기준 3~7일이다.
- 타입 검사와 45개 테스트를 통과했다. 두 번들의 JavaScript를 각각 로컬 WKWebView에서 모의 광고 호스트와 함께 실행했다. 홈에서 카드 뽑기까지 요청 0회, 결과에서 1회, 확대·입력 중 숨김, 컬렉션 이동 시 해제를 확인했다. 로컬에서는 토스 Storage 브리지가 없어 저장 실패 안내가 나왔다. 토스 실기기 및 실광고 노출 결과는 미확인이다.
- [ ] 토스 승인 및 §6의 광고 그룹 ID 일치 확인 후 사용자가 직접 운영용 `20261213-4`만 출시한다. 현재 공개 버전이 달라졌거나 광고 제한·반려·사용자 중단 요청이 있으면 다시 확인한다. 출시 후 콘솔에서 공개 버전과 출시 시각을 확인한다.
