import { Button, TextArea } from "@toss/tds-mobile";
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
      <TextArea
        variant="box"
        aria-labelledby="journal-heading"
        value={text}
        onChange={(event) => {
          setText(event.target.value);
          setSaved(null);
        }}
        maxLength={200}
      />
      <Button
        size="medium"
        variant="weak"
        onClick={async () => {
          const trimmed = text.trim();
          setText(trimmed);
          setSaved(await onSave(trimmed));
        }}
        style={{ marginTop: 8 }}
      >
        저장
      </Button>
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
