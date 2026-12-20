import type { Metadata } from "next";
import { headers } from "next/headers";
import { localeFromHeaders } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const english = localeFromHeaders(await headers()) === "en";
  const title = english
    ? "Free Tarot Reading — Daily Card & Three-Card Spread | Arca Tarot"
    : "무료 타로 리딩 | 오늘의 카드·과거 현재 미래 | 아르카 타로";
  const description = english
    ? "Draw a free daily tarot card or a three-card past, present, and future spread, then read upright and reversed meanings."
    : "오늘의 카드 한 장이나 과거, 현재, 미래를 짚어 보는 세 장을 무료로 뽑아 보세요. 카드 방향에 따라 해석도 달라져요.";

  return {
    title: { absolute: title },
    description,
    openGraph: { title, description },
    twitter: { title, description },
  };
}

export default function ReadingLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
