/**
 * 티켓 정책 상수.
 *
 * `tickets.ts`에서 떼어낸 이유는 그 파일이 `store`를 값으로 끌어오고, `store`가
 * `"use client"` + React 훅이기 때문이다. 미니앱이 상수 하나를 읽으려고 웹 전용
 * localStorage 스토어를 통째로 번들에 넣을 수는 없다.
 *
 * 값의 출처는 여전히 하나다 — `tickets.ts`가 여기서 다시 내보낸다.
 */

/** 비로그인 사용자의 하루 티켓. */
export const DAILY_TICKETS_BASE = 2;

/** 로그인하면 하루에 이만큼 더 받는다. */
export const SIGNED_IN_BONUS = 1;
