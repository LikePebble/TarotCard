import { operatorBullets, type LegalDocument, type LegalDocumentId } from "@data/legal";

const version = "1.0";
const effectiveDate = "2026-12-12";
const contact = { heading: "운영자 및 개인정보 문의", paragraphs: ["개인정보 보호책임자는 운영자입니다."], bullets: operatorBullets };

export function mobileLegal(id: LegalDocumentId): LegalDocument {
  return {
    id, version, effectiveDate,
    title: id === "terms" ? "아르카 타로 앱 이용약관" : "아르카 타로 앱 개인정보처리방침",
    revisions: [{ version, effectiveDate, summary: "독립 앱의 기기 저장, 인앱 결제 및 광고 안내" }],
    sections: id === "terms" ? [
      { heading: "리딩과 기록", paragraphs: [
        "카드 해석은 자신의 상황을 돌아보기 위한 참고 자료입니다. 미래를 확정하거나 전문적인 상담을 대신하지 않습니다.",
        "회원가입 없이 하루 세 가지 주제까지 무료로 뽑을 수 있습니다. 일기와 리딩은 이 앱에 저장되며 웹이나 토스와 동기화되지 않습니다.",
      ] },
      { heading: "후원과 광고 제거", paragraphs: [
        "후원은 이 앱의 광고를 영구 제거하는 일회성 인앱 상품입니다. 결제 화면에 표시된 금액이 청구되며 자동 갱신되지 않습니다. 리딩 횟수와 이용 가능한 덱은 같습니다.",
        "같은 스토어와 구매 계정으로 MY에서 구매를 복원할 수 있습니다. 다른 스토어나 웹, 토스에는 적용되지 않습니다. 구매 복원으로 일기나 리딩은 복구되지 않습니다.",
        "결제 취소와 환불은 구매한 스토어에서 신청할 수 있습니다. 관련 법령과 해당 스토어 절차가 적용되며 환불되면 광고 제거 혜택이 종료됩니다.",
      ] },
      contact,
    ] : [
      { heading: "기기에 저장되는 정보", paragraphs: [
        "카드, 주제, 날짜, 일기, 선택한 덱과 테마를 앱 안에 저장합니다. 아르카 서버로 동기화하지 않으며 일기와 리딩 내용을 광고 요청에 포함하지 않습니다. 앱 데이터를 지우거나 앱을 삭제하면 기록을 잃을 수 있습니다.",
      ] },
      { heading: "구매 확인", paragraphs: [
        "Apple 또는 Google이 결제를 처리합니다. 앱은 상품 식별자와 스토어가 제공하는 거래 내역을 이용해 광고 제거, 구매 복원 및 환불 상태를 확인합니다. 운영자가 카드 번호를 받지 않습니다.",
      ] },
      { heading: "광고와 개인정보 선택", paragraphs: [
        "리딩 결과 화면 상단에 광고를 제공하기 위해 Google AdMob과 동의 관리 도구를 사용합니다. 광고 제공, 측정, 오류 분석과 부정행위 방지를 위해 Google이 IP 주소, 기기 식별자, 광고 상호작용, 진단 정보 등을 처리할 수 있습니다.",
        "지역에 따라 광고 선택 화면이 제공됩니다. 선택 변경이 필요한 지역에서는 MY의 광고 개인정보 설정에서 다시 선택할 수 있습니다. Google의 처리 및 보관 기준은 policies.google.com/privacy에서 확인할 수 있습니다.",
      ] },
      contact,
    ],
  };
}
