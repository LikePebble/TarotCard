import { useState } from "react";
import { GoldButton } from "../ui/Screen";

type Props = {
  initial: string;
  onSave: (text: string) => Promise<boolean>;
};

export default function Journal({ initial, onSave }: Props) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState<boolean | null>(null);

  return (
    <section style={{ marginTop: 36, borderTop: "1px solid var(--line)", paddingTop: 24 }}>
      <h2 id="journal-heading" style={{ fontSize: 15 }}>
        오늘 마음에 남은 것을 한 줄 적어 보세요
      </h2>
      <textarea
        aria-labelledby="journal-heading"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSaved(null);
        }}
        rows={3}
        maxLength={200}
        style={{
          width: "100%",
          boxSizing: "border-box",
          marginTop: 10,
          padding: 12,
          borderRadius: 12,
          border: "1px solid var(--line)",
          background: "var(--ink-1)",
          color: "var(--cream)",
          fontFamily: "var(--font-reading)",
          // 16 미만이면 iOS WebKit이 포커스 시 화면을 확대한다. 웹도 16이다.
          fontSize: 16,
          lineHeight: "24px",
          resize: "vertical",
        }}
      />
      <GoldButton
        onClick={async () => {
          const trimmed = text.trim();
          setText(trimmed);
          setSaved(await onSave(trimmed));
        }}
        style={{ marginTop: 12 }}
      >
        저장
      </GoldButton>
      {saved === true ? (
        <p style={noteStyle}>저장했습니다</p>
      ) : saved === false ? (
        <p style={noteStyle}>이 기기에 저장하지 못했습니다</p>
      ) : null}
      <p style={noteStyle}>
        나중에 이 카드를 다시 만나면, 오늘 적은 마음도 함께 돌아볼 수 있습니다.
      </p>
    </section>
  );
}

const noteStyle = {
  margin: "10px 0 0",
  fontSize: 13,
  color: "var(--muted)",
} as const;
