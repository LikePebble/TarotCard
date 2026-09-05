import { useState } from "react";

type Props = {
  initial: string;
  onSave: (text: string) => void;
};

export default function Journal({ initial, onSave }: Props) {
  const [text, setText] = useState(initial);
  const [saved, setSaved] = useState(false);

  return (
    <section style={{ marginTop: 32 }}>
      <h2 style={{ fontSize: 16 }}>오늘 마음에 남은 것을 한 줄 적어 보세요</h2>
      <textarea
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSaved(false);
        }}
        rows={3}
        style={{ width: "100%", padding: 8, fontSize: 15 }}
      />
      <button
        onClick={() => {
          onSave(text.trim());
          setSaved(true);
        }}
        style={{ marginTop: 8, padding: "8px 16px" }}
      >
        저장
      </button>
      {saved ? <span style={{ marginLeft: 8, opacity: 0.7 }}>저장했습니다</span> : null}
      <p style={{ fontSize: 13, opacity: 0.7 }}>
        나중에 이 카드를 다시 만나면, 오늘 적은 마음도 함께 돌아볼 수 있습니다.
      </p>
    </section>
  );
}
