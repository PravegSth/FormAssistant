const rows = [150, 206, 262]

// Two paper forms. The highlight moves from field to field, like the guide.
export function HeroArt() {
  return (
    <svg className="hero-art" viewBox="0 0 480 390" aria-hidden="true">
      <g transform="rotate(9 330 200)">
        <rect className="art-back" x="215" y="34" width="230" height="310" rx="10" />
        <text className="art-back-code" x="425" y="78" textAnchor="end">
          I-129
        </text>
        {[110, 150, 190, 230, 270].map((y) => (
          <rect key={y} className="art-back-line" x="385" y={y} width="40" height="14" rx="3" />
        ))}
      </g>

      <g transform="rotate(-4 190 200)">
        <rect className="art-page" x="55" y="24" width="270" height="342" rx="10" />
        <text className="art-code" x="79" y="74">
          I-765
        </text>
        <rect className="art-line" x="205" y="50" width="96" height="8" rx="4" />
        <rect className="art-line" x="205" y="66" width="66" height="8" rx="4" />
        <rect className="art-heading" x="79" y="96" width="222" height="22" rx="4" />

        {rows.map((y) => (
          <g key={y}>
            <rect className="art-line" x="79" y={y - 14} width="84" height="8" rx="4" />
            <rect className="art-field" x="79" y={y} width="222" height="28" rx="4" />
          </g>
        ))}

        <rect className="art-line" x="79" y="314" width="222" height="8" rx="4" />
        <rect className="art-line" x="79" y="332" width="150" height="8" rx="4" />

        <g className="art-moving">
          <rect className="art-highlight" x="79" y="150" width="222" height="28" rx="4" />
          <rect className="art-answer" x="91" y="160" width="92" height="8" rx="4" />
          <path className="art-bubble" d="M330 128h122a10 10 0 0 1 10 10v52a10 10 0 0 1-10 10H330a10 10 0 0 1-10-10v-16l-14-10 14-10v-16a10 10 0 0 1 10-10z" />
          <circle className="art-tick-circle" cx="345" cy="153" r="11" />
          <path className="art-tick" d="m340 153 4 4 7-8" />
          <rect className="art-bubble-title" x="364" y="149" width="76" height="8" rx="4" />
          <rect className="art-line" x="335" y="174" width="105" height="7" rx="3.5" />
        </g>
      </g>
    </svg>
  )
}
