# 아르카 타로 독립 앱 출시 준비

[확정 범위](../handoff-2026-12-12.md) · 2026-12-12 · 로컬 개발 빌드 · 미제출

## 제품과 과금

- 잠정 앱 ID는 양쪽 모두 `kr.ai.realm.arca`이며 디버그는 `.debug`를 붙인다. 등록 가능 여부와 서명 팀은 미확인이다. iPhone iOS 16 이상, Android API 26 이상으로 설정했다.
- 상품 ID는 양쪽 모두 `arca_support_ad_free`. 미국 가격 **USD 0.99**의 비소모성 1회 구매다. 스토어에서 받은 현지 가격만 MY의 구매 버튼에 표시한다. 상품 조회 실패 시 복원과 재시도를 제공한다.
- 하루 세 주제, 주제별 한 번, 덱 네 종, 기기 일기와 도감은 모두 무료다. 스토어 간 권한과 웹·토스 기록은 공유하지 않는다. 앱 데이터 삭제 전에는 일기 소실에 유의한다.
- ~~결과의 본문 끝이 화면에 들어온 후 네이티브 하단 배너 한 개를 요청한다.~~ → 2026-12-12 노출 위치 변경 요청에 따라 결과를 열 때 스크롤 없이 상단 고정 배너 한 개를 요청한다. 상태 표시줄 아래에 배치하고 뒤로가기 영역과 16pt(iOS) 또는 16dp(Android)를 띄운다. 카드 확대와 일기 입력 중, 화면 이탈, 소유 여부 미확인, 광고 요청 불허, 구매 완료 시 숨긴다. 앱 화면은 광고 SDK에 리딩 주제나 일기 본문을 보내지 않는다.
- 스토어가 확인한 소유 상태를 사용한다. 기기 저장소의 플래그로 구매를 부여하지 않는다. Android는 Play 공개키로 구매 서명과 패키지, 상품, 결제 완료 여부를 확인하고 승인 처리한다. 별도 서버 검증 및 서버 알림은 미구현이다. [Google Play 결제 처리](https://developer.android.com/google/play/billing/integrate)와 [보안 권장 사항](https://developer.android.com/google/play/billing/security)을 참고해 운영 시 서버 검증 필요성을 검토한다.

## 광고 위치와 운영 판단

2026-12-12 독립 앱에 적용했다. [iOS 상단](mobile-qa/top-banner-ios.png) · [Android 상단](mobile-qa/top-banner-android.png) · [스크롤](mobile-qa/top-banner-scroll.png) · [카드 확대](mobile-qa/top-banner-zoom.png) · [일기 입력](mobile-qa/top-banner-edit.png). 테두리가 있는 사각형은 별도 미리보기 빌드에서 실제 광고와 같은 크기로 그린 모의 배너다.

- 새 리딩과 저장된 결과를 여는 화면만 대상으로 한다. 홈, 셔플, 주제 선택, 도감, 일기 편집 화면, MY에는 광고를 추가하지 않았다. 후원은 MY에 둔다.
- [AdMob 배치 권장 사례](https://support.google.com/admob/answer/6275335?hl=en)와 [피해야 할 배치](https://support.google.com/admob/answer/6275345?hl=en)를 참고했다. 광고는 스크롤 바깥 전용 공간에 둔다. 뒤로가기와의 간격 16은 앱에서 정한 값이다. 카드와 조작 영역을 확보하려고 320×50을 유지하고, 진입 시 사용 가능한 폭 320 또는 높이 480 미만은 건너뛴다. 광고 수신에 실패하거나 진입 8초 후에도 광고가 없으면 그 결과에서는 공간을 회수한다.
- [Google Android 배너 예제](https://github.com/googleads/googleads-mobile-android-examples/blob/fa50f41b52b9e43da94dd99e560ef43b53784c45/java/admob/BannerExample/app/src/main/java/com/google/android/gms/example/bannerexample/MyActivity.java)처럼 배너 컨테이너와 생명 주기를 분리했다. 같은 화면에서 일기나 확대를 닫을 때 기존 배너를 재사용한다. 앱이 직접 보내는 새 요청은 [AdMob 구현 지침](https://support.google.com/admob/answer/2936217?hl=en)에 따라 실행 중인 네이티브 화면에서 최소 60초 간격을 둔다. [빠른 재진입](mobile-qa/top-banner-reopen.png)과 [60초 경과 뒤 재진입](mobile-qa/top-banner-later.png)을 Android 모의 배너로 확인했다. SDK 자동 새로고침 주기는 AdMob 콘솔에서 별도로 확인한다.
- [Reddit 개발자 사례](https://www.reddit.com/r/admob/comments/1wla3ke/i_think_someone_is_intentionally_clicking_on_my/)에서는 상단 이동 후에도 무효 클릭이 보고됐다. 이 사례로 상단의 수익 우위를 판단할 수 없다. [Vinwap 실험](https://firebase.google.com/case-studies/vinwap)은 광고를 더 많이 보여줄 때 유지율과 수익을 함께 평가했다. 아르카에서 같은 효과가 날지는 미확인이다.

### 출시 후 확인할 지표

1. OS별로 결과 화면 전용 광고 단위를 지정한다. 광고 요청 대비 노출, 노출 1,000회당 수익, 일간 활성 사용자당 광고·후원 합산 수익을 같은 기간으로 비교한다.
2. 1일·7일 재방문율, 일기 저장 비율, 오터치 문의와 무효 트래픽을 함께 살핀다. 클릭률이 갑자기 오르면 배치와 조작 간격부터 점검한다.
3. [적응형 배너 실험 사례](https://admob.google.com/home/resources/nibg-achieves-200-percent-increase-in-ecpm/)는 가로 게임 사례다. 향후 비교할 때는 상단 위치와 요청 간격을 고정하고 크기만 달리한다. 수익 증가와 함께 재방문·기록 경험이 유지되는지 검증한 뒤 결정한다. 현재는 신규 분석 SDK나 사용자 추적, 운영 A/B 실험을 추가하지 않았다.

### AdMob 등록 기록

2026-12-12 AdMob에 양쪽 모두 미출시 앱 ‘아르카 타로’로 등록했다. 배너는 각 OS의 결과 화면 전용이다.

| 플랫폼 | 앱 ID | 광고 단위 ID |
|---|---|---|
| [Android · arca_android_top_banner](https://admob.google.com/v2/apps/5260568409/adunits/list) | `ca-app-pub-4183473560804162~5260568409` | `ca-app-pub-4183473560804162/7597802187` |
| [iOS · arca_ios_top_banner](https://admob.google.com/v2/apps/3136647146/adunits/list) | `ca-app-pub-4183473560804162~3136647146` | `ca-app-pub-4183473560804162/3904747993` |

iOS 시뮬레이터 Release 앱의 Info.plist와 Android Gradle release 설정에서 위 값을 확인했다. Android 디버그 APK·AAB는 테스트 광고용이다. 스토어에 공개하고 [AdMob에서 스토어를 연결한 후 검토](https://support.google.com/admob/answer/9989980)를 받아야 광고 게재 제한이 풀린다. [app-ads.txt](../../public/app-ads.txt)는 콘솔의 게시자 정보로 작성했다. 웹 배포 후 스토어에 기재한 개발자 웹사이트의 도메인에서 크롤러가 이 파일을 읽는지 확인해야 한다.

토스판은 [별도 광고 그룹과 QR 검증 절차](miniapp-release-checklist.md#6-인앱-광고)를 사용한다.

## 다시 빌드하기

루트에 의존성이 설치되어 있어야 한다. 소스가 바뀌면 네이티브 빌드 전에 `build:mobile`을 다시 실행한다. 네이티브 프로젝트는 생성된 `mobile/web`을 읽는다. 토스용 `miniapp/dist`와 분리되어 있다.

```sh
./node_modules/.bin/tsc --noEmit -p miniapp/tsconfig.json
./node_modules/.bin/vitest run --root miniapp
npm --workspace miniapp run build:mobile
(cd mobile/android && ./gradlew :app:assembleDebug :app:bundleDebug :app:lintDebug)
(cd mobile/ios && xcodegen generate && xcodebuild -scheme Arca -destination 'platform=iOS Simulator,name=iPhone 17' -derivedDataPath build build)
```

iOS는 XcodeGen 2.46.0으로 생성한 [프로젝트](../../mobile/ios/project.yml)의 Arca 스킴을 사용한다. Xcode Run은 로컬 [StoreKit 구성](../../mobile/ios/Support.storekit)을 사용한다. 시뮬레이터 앱을 직접 열면 이 구성이 주입되지 않는다. 로컬 테스트는 실제 청구가 없다.

```sh
cd mobile/ios
xcodebuild -scheme Arca -destination 'platform=iOS Simulator,name=iPhone 17' -parallel-testing-enabled NO -collect-test-diagnostics never test
```

## 검증 기록

| 항목 | 관찰 |
|---|---|
| 토스판 | TypeScript 통과, Vitest 45개 통과, 별도 임시 경로에서 Vite와 AIT 패키징 성공. 토스 번들에 후원 문구·구매 이벤트 없음. 실제 토스 기기 재검증은 남아 있다. |
| 독립 앱 | iOS 시뮬레이터 앱, Android 디버그 APK와 AAB의 330개 파일을 공통 출력과 바이트 비교. 덱별 카드 앞면 78장씩, 원격 폰트와 토스 SDK 제외. |
| iOS | Xcode 27, iPhone 17 시뮬레이터. MY에서 구매 후 광고 제거 문구 전환과 광고 초기화 차단, $0.99 상품 조회, 구매, 복원, 환불에 대한 StoreKit Test 2개 통과. |
| Android | API 35 전용 에뮬레이터에서 설치, 홈, 뽑기, 결과, 일기 저장과 재실행 후 기록 통계, 뒤로가기, 월하비원 도감, 테마 전환, 스토어 연결 실패 안내 확인. 린트 오류 0, 경고 3건은 WebView JavaScript, 아이콘 리소스 버전과 단색 아이콘이다. |
| 남은 실증 | 실기기·상용 스토어 결제, Google Play 라이선스 테스트, UMP 지역별 동의와 실제 배너 노출, 실기기 네트워크 차단 테스트는 아직 진행하지 않았다. |

화면 기록은 [iOS 홈](mobile-qa/ios-home.png), [Android 결과](mobile-qa/android-result.png), [도감](mobile-qa/android-collection.png), [MY의 상품 미연결 상태](mobile-qa/android-my.png)에서 볼 수 있다. 개발 확인용으로 촬영했다.

## 출시 전 확인

- [ ] 앱 ID와 버전, 운영자 정보, 판매 자격, 세금·정산 계약, 지원 연락처 및 서명 설정을 확인한다. 아트·아이콘·폰트의 개인 제작자 기준 상업용 앱 재배포 권리와 표시 조건은 별도로 확인한다.
- [ ] App Store Connect에서는 비소모품, Play Console에서는 소비하지 않는 일회성 상품으로 동일 ID와 미국 가격을 등록한다. Play 구매 옵션은 기본 구매 한 가지로 둔다. 앱 안에서 현지 가격이 일치하는지 확인한다.
- [x] AdMob OS별 앱과 배너 단위를 등록했다. iOS Release와 Android release에 운영 ID를 지정했다. 별도 빌드 환경에서 `ADMOB_APP_ID`, `ADMOB_BANNER_ID`를 덮어쓰는 경우 위 표와 대조한다.
- [ ] Android Gradle 속성 `PLAY_PUBLIC_KEY`에 앱의 Base64 라이선스 공개키를 지정한다. 서명 키나 비밀번호를 저장소에 넣지 않는다.
- [ ] AdMob에서 스토어 연결, app-ads.txt 확인, 앱 검토와 개인정보 보호 메시지 설정을 마친다. [iOS 동의 관리](https://developers.google.com/admob/ios/privacy)와 [Android 동의 관리](https://developers.google.com/admob/android/privacy)에 따라 동의, 거부, 설정 변경, 무응답, 광고 없음과 키보드 전환을 실기기에서 확인한다.
- [ ] [앱 약관과 개인정보처리방침 초안](../../miniapp/src/platform/mobileLegal.ts)의 시행일, 운영자, 결제·환불, 광고 데이터 처리와 국외 이전 여부를 검토한다. 독립 앱용 공개 방침 URL을 준비한다. 웹판의 무료 전용 문구는 사용하지 않는다. [Apple 개인정보 공개](https://developers.google.com/admob/ios/privacy/data-disclosure)와 [Play 데이터 보안](https://developers.google.com/admob/android/privacy/play-data-disclosure)을 실제 SDK 설정에 맞춰 작성한다. iOS 추적 여부와 ATT 필요성도 확인한다.
- [ ] 실제 스토어 ID의 내부 테스트 빌드에서 신규 구매, 취소, 보류·승인, 복원, 환불, 재설치, 다른 계정, 통신 실패, 광고 제거 후 재실행을 확인한다. iOS 샌드박스는 로컬 StoreKit 구성을 끄고 진행한다.
- [ ] [Apple 심사 지침 4.2 및 4.3(b)](https://developer.apple.com/app-store/review/guidelines/#spam)에 맞춰 차별점을 검토한다. 운세 앱은 심사 위험이 있다. 오프라인 도감, 날짜별 리딩 재열람 및 일기 흐름을 심사자에게 보여 준다. 앱 심사 통과는 미확정이다.
- [ ] 최종 빌드에서 스크린샷과 설명을 다시 확인한다. 운영 서명, 업로드와 심사 제출은 별도 승인 후 진행한다.

## 스토어 소개 초안

**아르카 타로**
하루 한 장, 내 마음을 기록하는 타로 일기

오늘 마음에 걸리는 질문을 골라 한 장을 펼쳐 보세요. 네 가지 덱으로 카드의 정방향과 역방향을 읽고, 그날 떠오른 생각을 일기에 남길 수 있습니다. 달력에서 같은 카드가 다른 날에는 어떤 의미로 다가왔는지 돌아보세요.

회원가입 없이 하루 세 가지 주제를 무료로 살펴볼 수 있습니다. 카드와 해석은 기기에 담겨 있어 인터넷이 없는 곳에서도 열립니다. 선택 사항인 한 번의 후원으로 광고를 영구 제거할 수 있습니다.
