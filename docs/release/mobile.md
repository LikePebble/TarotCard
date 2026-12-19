# 아르카 타로 독립 앱 출시 준비

[확정 범위](../handoff-2026-12-12.md) · 2026-12-13 · 1.0.0(1) TestFlight 및 Play 내부 테스트 배포

## 2026-12-19 오늘의 타로 위젯과 한국어 문구

홈 화면의 위젯 목록에서 **아르카 타로 → 오늘의 타로**를 선택합니다. iOS는 가로형 중간 크기, Android는 기본 4×2 크기입니다. 위젯은 무료이며 광고가 없습니다.

- 오늘 뽑은 카드가 없으면 위젯을 눌러 주제를 고릅니다. 카드는 앱에서 직접 뽑습니다.
- 카드가 여러 장이면 이 기기에서 오늘 마지막으로 뽑은 한 장을 보여 줍니다. 그림과 방향, 주제, 카드 이름, 정방향과 역방향별로 쓴 한 줄 해석을 표시합니다. 위젯을 누르면 횟수를 쓰지 않고 저장된 결과를 다시 엽니다.
- 앱과 위젯은 카드 표시 정보만 공유합니다. 일기 본문과 사용자 식별자는 보내지 않습니다. 위젯의 주제와 카드 이름은 홈 화면을 보는 사람에게도 보입니다.
- 기기의 현지 날짜로 오늘을 판단합니다. 실제 화면 갱신 시각은 운영체제에 따라 달라질 수 있습니다. [WidgetKit 갱신 안내](https://developer.apple.com/documentation/widgetkit/keeping-a-widget-up-to-date)와 [Android 위젯 안내](https://developer.android.com/develop/ui/views/appwidgets)를 참고합니다.

### 로컬 검증

| 환경 | 확인한 동작 |
| --- | --- |
| iPhone 17 시뮬레이터 | [뽑기 전](mobile-qa/widget-ios-empty.jpg)에 앱을 종료하고 위젯을 눌러 사랑을 선택했습니다. [완드 페이지 역방향](mobile-qa/widget-ios-filled.jpg)을 확인하고 앱을 다시 종료한 뒤 위젯을 눌러 [저장한 해석과 상단 테스트 배너](mobile-qa/widget-ios-reopen.jpg)를 확인했습니다. |
| Android API 35 에뮬레이터 | [클래식 덱의 첫 카드](mobile-qa/widget-android-now.jpg)에서 츄츄의 하루로 덱을 바꾸고 다른 주제로 뽑았습니다. [가장 최근 카드](mobile-qa/widget-android-check.jpg)를 눌러 [같은 카드의 전체 해석](mobile-qa/widget-android-card2.jpg)을 확인했습니다. 기기 시간대를 바꿔 [다음 날 위젯](mobile-qa/widget-android-reset.jpg)과 [새 주제 선택 화면](mobile-qa/widget-android-nextday.jpg)을 확인한 뒤 원래 시간대로 돌렸습니다. |
| 자동 검사 | 웹 575개, 미니앱 48개, iOS 3개 테스트와 두 TypeScript 검사를 통과했습니다. iOS에서는 네 덱의 썸네일 저장, 다음 날 조회, 초기화, 기존 구매와 복원, 환불을 확인했습니다. |

웹과 토스 미니앱, 독립 앱의 한국어 화면 문구와 카드 해석을 다듬었습니다. 해석의 원전과 방향, 주제, 시점 구분은 유지했습니다. 웹과 토스의 로컬 HTTP 응답과 한국어 웹 메타데이터를 확인했습니다. Aside의 시크릿 창에 연결하지 못해 두 브라우저 화면의 조작과 확대 동작은 검증하지 못했습니다.

### 실기기 배포 전

- [ ] XcodeGen으로 프로젝트를 다시 만들고 앱과 위젯 확장의 서명에 같은 [App Group](https://developer.apple.com/documentation/xcode/configuring-app-groups)을 연결합니다. Release는 `kr.ai.realm.arca`와 `kr.ai.realm.arca.widget`에 `group.kr.ai.realm.arca`를 사용합니다. Debug는 `group.kr.ai.realm.arca.debug`를 사용합니다. 이번 작업은 로컬 설정까지 진행했습니다.
- [ ] 실기기에서 자정 이후 갱신, 큰 글자, 앱 종료 후 열기, 광고 제거 구매 후 재진입을 확인합니다. 실제 자정까지 기다린 검사는 진행하지 않았습니다.
- [ ] 츄츄의 하루에서 그림에 적힌 ‘소드 시종’과 앱의 ‘소드 페이지’ 표기가 달랐습니다. 기존 [카드 명패 수정 목록](../deck-title-ko-fixes.md)에 따라 아트 제작 단계에서 확인합니다.

## 2026-12-17 광고와 광고 제거 상품

- 독립 앱의 [클래식 덱 뒷면](../../public/decks/classic/card-back.webp)은 [컬렉션](mobile-qa/ios-classic-collection.jpg), 리딩과 뽑기에서 같은 파일을 쓴다. 웹과 토스의 표시 방식은 유지한다.
- 구매 위치는 **하단 MY → 통계 아래 광고 영구 제거 → 현지 가격 · 광고 제거하기**다. [구매 복원](mobile-qa/ios-ad-free-purchase.jpg)은 같은 카드에 있다. [구매 후](mobile-qa/ios-ad-free-owned.jpg)에는 다시 구매할 수 없고 리딩 결과에 배너를 요청하지 않는다.
- 22:11 KST [App Store Connect 상품](https://appstoreconnect.apple.com/apps/6846628750/distribution/iaps/6848655716)을 다시 열어 비소모품 `arca_support_ad_free`, 제출 준비 중, 대한민국 ₩1,100과 미국 $0.99, 신규 지역 자동 추가 꺼짐, 한·영 설명, 상위 앱과 동일한 세금 카테고리와 심사 스크린샷을 확인했다. 두 지역은 앱 판매 지역이 미설정인 상태에서 정한 상품 초안 범위다. 출시 전 앱 판매 지역과 맞춘다. 유료 앱 계약, 정산 계좌 및 한·미 세금 양식은 활성 상태다. 첫 비소모품은 [새 앱 버전과 함께 심사](https://developer.apple.com/help/app-store-connect/manage-submissions-to-app-review/submit-an-in-app-purchase)에 제출한다.
- [Play Console 일회성 제품](https://play.google.com/console/u/0/developers/8819816182474457820/app/4975011636294593328/one-time-products)은 Google Payments 판매자 계정 설정이 필요해 접근할 수 없었다. 계정 변경과 상품 등록은 하지 않았다.
- AdMob 단독 구성에서 구매 및 동의 확인 후 초기화를 시작하고 바로 배너를 요청한다. 중개 도입 시 [iOS](https://developers.google.com/admob/ios/quick-start)와 [Android](https://developers.google.com/admob/android/quick-start)의 초기화 완료 대기와 8초 제한을 함께 재검토한다. iPhone 17 별도 디버그 실행에서 테스트 ID로 요청하고 8초 후 빈 공간을 회수했다. 광고 도메인이 0.0.0.0으로 해석되는 환경에서 소재 노출은 확인하지 못했다.
- iPhone 17 로컬 StoreKit 테스트 2개에서 MY 구매와 광고 초기화 차단, 새 저장소 객체에서 권한 조회, 복원, 환불을 확인했다. TestFlight 실기기 구매와 실제 광고 게재는 미검증이다. 양쪽 로컬 Release 빌드에서 운영 광고 ID와 상품 ID, 뒷면을 확인했다. 변경본은 서명·업로드하지 않았으며 기존 배포 빌드 2와 구분해 다음 빌드 번호를 사용한다.

## 1.0.0(2) 첫 화면 수정

- ~~독립 앱은 밝은 화면으로 시작하고 MY에서 테마를 바꾼다.~~ → iPhone 첫 실행에서 본문이 비는 제보와 블랙 테마 고정 요청에 따라 두 독립 앱 모두 기존 저장값과 관계없이 어두운 화면만 사용한다. 토스판은 기존 정책을 유지한다.
- iOS의 앱 내부 경로 검사를 통일했다. 독립 앱은 첫 HTML에 실행 코드와 스타일을 묶고 스크립트 해시를 검증한다. iOS에서 화면이 뜨지 않으면 다시 시도 버튼을 표시한다. 기존 저장소 주소와 일기 데이터는 바꾸지 않았다.
- [iPhone 17 Pro Max 시뮬레이터](mobile-qa/ios-dark-2.png)와 [Android 에뮬레이터](mobile-qa/android-dark-2.png)에서 확인했다. 빌드 1의 실기기 빈 화면은 시뮬레이터에서 재현되지 않았다.

## 제품과 과금

- 등록한 앱 ID는 양쪽 모두 `kr.ai.realm.arca`이며 디버그는 `.debug`를 붙인다. iPhone iOS 16 이상, Android API 26 이상으로 설정했다.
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
- [x] App Store Connect에서 광고 제거 비소모품을 등록했다.
- [ ] Play Console에서는 소비하지 않는 일회성 상품으로 동일 ID와 미국 가격을 등록한다. Play 구매 옵션은 기본 구매 한 가지로 둔다. 두 플랫폼에서 실제 현지 가격을 확인한다.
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
