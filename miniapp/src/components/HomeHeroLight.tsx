export function HomeHeroLight({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 300 400"
      width="100%"
      height="100%"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <style>{`
        .hhl-rays, .hhl-card { transform-box: fill-box; transform-origin: center; }
        @keyframes hhl-rotate { to { transform: rotate(360deg); } }
        @keyframes hhl-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        @keyframes hhl-twinkle {
          0%, 100% { opacity: .2; }
          50% { opacity: .85; }
        }
        @keyframes hhl-breathe {
          0%, 100% { opacity: .12; }
          50% { opacity: .22; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .hhl-rays { animation: hhl-rotate 60s linear infinite; }
          .hhl-card { animation: hhl-float 6s ease-in-out infinite; }
          .hhl-spark-1 { animation: hhl-twinkle 3.6s ease-in-out -.8s infinite; }
          .hhl-spark-2 { animation: hhl-twinkle 4.8s ease-in-out -2.1s infinite; }
          .hhl-spark-3 { animation: hhl-twinkle 4.1s ease-in-out -1.4s infinite; }
          .hhl-pool { animation: hhl-breathe 5.5s ease-in-out infinite; }
        }
      `}</style>

      <rect width="300" height="400" fill="var(--color-ink-0)" />
      <ellipse
        className="hhl-pool"
        cx="150"
        cy="347"
        rx="105"
        ry="30"
        fill="var(--color-gold-soft)"
        opacity=".12"
      />

      <g fill="none" stroke="var(--color-line-gold)" strokeWidth="1">
        <path d="M45 267a105 105 0 0 1 210 0" opacity=".42" />
        <path d="M65 267a85 85 0 0 1 170 0" opacity=".32" />
        <path d="M85 267a65 65 0 0 1 130 0" opacity=".22" />
      </g>

      <g className="hhl-rays" fill="none" stroke="var(--color-gold)" strokeLinecap="round">
        <circle cx="150" cy="68" r="20" fill="var(--color-ink-1)" strokeWidth="1.25" />
        {Array.from({ length: 16 }, (_, index) => (
          <line
            key={index}
            x1="150"
            y1="38"
            x2="150"
            y2={index % 2 === 0 ? "29" : "33"}
            strokeWidth={index % 2 === 0 ? "1.25" : "1"}
            transform={`rotate(${index * 22.5} 150 68)`}
          />
        ))}
      </g>
      <circle cx="150" cy="68" r="8" fill="var(--color-gold-soft)" opacity=".28" />

      <g className="hhl-card">
        <rect
          x="105"
          y="142"
          width="90"
          height="132"
          rx="9"
          fill="var(--color-ink-1)"
          stroke="var(--color-gold)"
          strokeWidth="1.25"
        />
        <rect
          x="112"
          y="149"
          width="76"
          height="118"
          rx="5"
          fill="none"
          stroke="var(--color-line-gold)"
        />
        <path
          d="M150 187l21 21-21 21-21-21 21-21Z"
          fill="var(--color-ink-2)"
          stroke="var(--color-gold-soft)"
        />
        <path d="M150 196l12 12-12 12-12-12 12-12Z" fill="none" stroke="var(--color-line-gold)" />
        <circle cx="150" cy="208" r="3" fill="var(--color-gold)" />
      </g>

      <g fill="var(--color-gold-soft)">
        <path className="hhl-spark-1" d="M73 154c0 8-4 12-12 12 8 0 12 4 12 12 0-8 4-12 12-12-8 0-12-4-12-12Z" />
        <path className="hhl-spark-2" d="M231 177c0 6-3 9-9 9 6 0 9 3 9 9 0-6 3-9 9-9-6 0-9-3-9-9Z" />
        <path className="hhl-spark-3" d="M67 238c0 4-2 6-6 6 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-6Z" />
      </g>

      <path d="M32 330H268" stroke="var(--color-line)" strokeWidth="1" />
      <path d="M94 330H206" stroke="var(--color-gold-soft)" strokeWidth="1" opacity=".65" />
      <ellipse cx="150" cy="330" rx="44" ry="5" fill="var(--color-muted)" opacity=".1" />
    </svg>
  );
}
