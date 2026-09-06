import { useState } from "react";

type Props = {
  initial: string;
  onSave: (text: string) => Promise<boolean>;
};

export default function Journal({ initial, onSave }: Props) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState<boolean | null>(null);

  return (
    <section style={{ marginTop: 32 }}>
      <h2 id="journal-heading" style={{ fontSize: 16 }}>
        오늘 마음에 남은 것을 한 줄 적어 보세요
      </h2>
      <textarea
        aria-labelledby="journal-heading"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSaved(false);
        }}
        rows={3}
        style={{ width: "100%", padding: 8, fontSize: 15 }}
      />
      <button
        onClick={async () => {
          const trimmed = text.trim();
          setText(trimmed);
          setSaved(await onSave(trimmed));
        }}
        style={{ marginTop: 8, padding: "8px 16px" }}
      >
        저장
      </button>
      {saved === true ? (
        <span style={{ marginLeft: 8, opacity: 0.7 }}>저장했습니다</span>
      ) : saved === false ? (
        <span style={{ marginLeft: 8, opacity: 0.7 }}>이 기기에 저장하지 못했습니다</span>
      ) : null}
      <p style={{ fontSize: 13, opacity: 0.7 }}>
        나중에 이 카드를 다시 만나면, 오늘 적은 마음도 함께 돌아볼 수 있습니다.
      </p>
    </section>
  );
}
