import { koCards } from "@data/ko";
import { DAILY_TICKETS_BASE, SIGNED_IN_BONUS } from "@lib/tickets-policy";

const DAILY = DAILY_TICKETS_BASE + SIGNED_IN_BONUS;

export default function App() {
  const fool = koCards["the-fool"];
  return (
    <main style={{ padding: 24, lineHeight: 1.7 }}>
      <h1>아르카 타로</h1>
      <p>오늘 {DAILY}번까지 받을 수 있습니다</p>
      <h2>{fool.nameKo}</h2>
      <p>{fool.description.split("\n\n")[0]}</p>
    </main>
  );
}
