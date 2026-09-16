import { useThemeContext } from "../theme/ThemeProvider";

/**
 * 웹 `src/app/HomeHero.tsx` 원문(`next/image`→`<img>`). 프레임·페더·라운드는 두 테마가
 * 같고 사진과 빛 연출만 갈린다.
 *
 * 다크: 웹의 촛불 사진(`concept_candles.jpg`) + 촛불 깜빡임.
 * 라이트: 그 "아침" 대응 사진(`concept_morning.jpg` — 같은 정면 구도, 중앙 THE SUN,
 * 창가 햇살) + 햇살 광선 흐름·먼지 입자·빛 번짐. 촛불 사진은 어두운 바탕을 전제해
 * 라이트 바탕에서는 검은 덩어리로 보인다. 원본은 `~/Documents/Image-Gen/hero-light/`.
 */
export function HomeHero() {
  const { theme } = useThemeContext();
  const light = theme === "light";
  return (
    <div className="mt-4 flex flex-1 items-center justify-center px-4 lg:mt-0 lg:min-h-[650px] lg:flex-none">
      <div className="home-hero-frame relative aspect-[3/4] w-full max-w-[340px] md:max-w-[384px] lg:max-w-[460px]">
        <div className="home-hero-media absolute inset-0 overflow-hidden">
          <img
            src={light ? "/hero/concept_morning.jpg" : "/hero/concept_candles.jpg"}
            alt={light ? "아침 햇살이 비추는 타로 카드" : "달빛과 촛불이 비추는 타로 카드"}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {light ? (
            <>
              <div className="home-hero-sun-glow pointer-events-none absolute inset-0" aria-hidden />
              <div className="home-hero-sun-beams pointer-events-none absolute inset-0" aria-hidden />
              <div className="home-hero-dust pointer-events-none absolute inset-0" aria-hidden />
            </>
          ) : (
            <>
              <div className="home-hero-candle-glow home-hero-candle-glow-near pointer-events-none absolute inset-0" aria-hidden />
              <div className="home-hero-candle-glow home-hero-candle-glow-far pointer-events-none absolute inset-0" aria-hidden />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-0/45 via-transparent to-ink-0/20" aria-hidden />
            </>
          )}
          <div className="home-hero-edge-feather pointer-events-none absolute inset-0" aria-hidden />
        </div>
      </div>
    </div>
  );
}
