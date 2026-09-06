import type { CSSProperties, ReactNode } from "react";

/**
 * 화면 껍데기.
 *
 * TDS `Top`은 흰 바탕을 전제로 만들어져 어두운 바탕에서 대비가 어긋난다.
 * 여백과 제목 크기는 웹에서 실측한 값이다(계획 문서의 표).
 */
export default function Screen({
  title,
  meta,
  children,
  titleSize = 27,
}: {
  title?: ReactNode;
  /** 제목 위에 놓는 작은 문구. 남은 횟수나 주제 이름이 온다. */
  meta?: ReactNode;
  titleSize?: number;
  children: ReactNode;
}) {
  return (
    <main style={{ padding: "20px 24px 32px", maxWidth: 520, margin: "0 auto" }}>
      {meta ? <p style={metaStyle}>{meta}</p> : null}
      {title ? <h1 style={{ fontSize: titleSize, lineHeight: 1.3 }}>{title}</h1> : null}
      {children}
    </main>
  );
}

const metaStyle: CSSProperties = {
  margin: "0 0 4px",
  fontSize: 13,
  color: "var(--muted)",
};

/** 웹의 gold CTA. 반지름 999, 높이 52, 15px. */
export function GoldButton({
  children,
  onClick,
  disabled,
  style,
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={{
        width: "100%",
        height: 52,
        borderRadius: 999,
        border: "none",
        background: "var(--gold)",
        color: "#201808",
        fontFamily: "var(--font-ui)",
        fontSize: 15,
        fontWeight: 600,
        cursor: disabled ? "default" : "pointer",
        opacity: disabled ? 0.4 : 1,
        ...style,
      }}
    >
      {children}
    </button>
  );
}

/** 보조 동작. 바탕 없이 선만 둔다. */
export function QuietButton({
  children,
  onClick,
  style,
}: {
  children: ReactNode;
  onClick: () => void;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        width: "100%",
        height: 52,
        borderRadius: 999,
        border: "1px solid var(--line)",
        background: "transparent",
        color: "var(--cream)",
        fontFamily: "var(--font-ui)",
        fontSize: 15,
        cursor: "pointer",
        ...style,
      }}
    >
      {children}
    </button>
  );
}
