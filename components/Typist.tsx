// Little developer typing on a laptop. Pure SVG + CSS, decorative.
export default function Typist() {
  return (
    <svg className="typist" viewBox="0 0 360 320" role="img" aria-label="Animated developer typing on a laptop">
      <defs>
        <radialGradient id="glow" cx="50%" cy="60%" r="55%">
          <stop offset="0" stopColor="#4ade80" stopOpacity=".35" />
          <stop offset="1" stopColor="#4ade80" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* floating code bits */}
      <g className="bits" fontFamily="ui-monospace, Consolas, monospace" fontWeight="700" fontSize="16">
        <text x="96" y="150" fill="#4ade80" className="bit b1">{"{ }"}</text>
        <text x="236" y="150" fill="#22d3ee" className="bit b2">{"</>"}</text>
        <text x="150" y="150" fill="#facc15" className="bit b3">;</text>
        <text x="200" y="150" fill="#e879f9" className="bit b4">{"=>"}</text>
        <text x="270" y="170" fill="#f89820" className="bit b5">@</text>
        <text x="70" y="170" fill="#60a5fa" className="bit b6">()</text>
      </g>

      {/* chair */}
      <rect x="112" y="128" width="136" height="150" rx="34" fill="#1c1c20" />

      {/* screen glow on him */}
      <ellipse cx="180" cy="170" rx="120" ry="110" fill="url(#glow)" className="glow" />

      {/* body / hoodie */}
      <g className="breathe">
        <path d="M118 270 C118 205 140 182 180 182 C220 182 242 205 242 270 Z" fill="#3b5278" />
        <path d="M168 186 L180 206 L192 186" fill="none" stroke="#24344f" strokeWidth="4" strokeLinecap="round" />
        <line x1="173" y1="204" x2="171" y2="226" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />
        <line x1="187" y1="204" x2="189" y2="226" stroke="#4ade80" strokeWidth="3" strokeLinecap="round" />

        {/* arms going to the keyboard (behind the lid) */}
        <path className="arm arm-l" d="M128 212 C110 228 112 246 132 254 L156 256" fill="none" stroke="#3b5278" strokeWidth="18" strokeLinecap="round" />
        <path className="arm arm-r" d="M232 212 C250 228 248 246 228 254 L204 256" fill="none" stroke="#3b5278" strokeWidth="18" strokeLinecap="round" />

        {/* head */}
        <g className="head">
          <rect x="172" y="160" width="16" height="18" rx="6" fill="#e0a872" />
          <circle cx="180" cy="128" r="38" fill="#f1c27d" />
          <path d="M142 126 C140 96 160 84 182 84 C206 84 222 98 219 124 C212 110 198 104 180 106 C164 106 150 112 142 126 Z" fill="#18181b" />
          <circle cx="142" cy="132" r="7" fill="#e0a872" />
          <circle cx="218" cy="132" r="7" fill="#e0a872" />
          {/* glasses */}
          <rect x="152" y="118" width="24" height="18" rx="6" fill="#4ade80" fillOpacity=".12" stroke="#e4e4e7" strokeWidth="2.5" />
          <rect x="184" y="118" width="24" height="18" rx="6" fill="#4ade80" fillOpacity=".12" stroke="#e4e4e7" strokeWidth="2.5" />
          <line x1="176" y1="125" x2="184" y2="125" stroke="#e4e4e7" strokeWidth="2.5" />
          {/* eyes */}
          <g className="eyes">
            <circle cx="164" cy="128" r="3.6" fill="#0c0c0e" />
            <circle cx="196" cy="128" r="3.6" fill="#0c0c0e" />
          </g>
          <path d="M172 148 Q180 154 188 148" fill="none" stroke="#7c4a2d" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      </g>

      {/* laptop lid (back side) */}
      <g>
        <path d="M112 270 L124 196 L236 196 L248 270 Z" fill="#d4d4d8" />
        <path d="M112 270 L124 196 L236 196 L248 270 Z" fill="none" stroke="#a1a1aa" strokeWidth="2" />
        {/* java cup sticker */}
        <g transform="translate(180 236)">
          <circle r="17" fill="#0c0c0e" />
          <path d="M-8 -2 H6 V5 C6 9 3 11 -1 11 C-5 11 -8 9 -8 5 Z" fill="#f89820" />
          <path d="M6 0 C10 0 10 6 6 6" fill="none" stroke="#f89820" strokeWidth="2" />
          <path d="M-3 -6 C-5 -9 -1 -10 -3 -13 M2 -6 C0 -9 4 -10 2 -13" fill="none" stroke="#5382a1" strokeWidth="1.6" strokeLinecap="round" />
        </g>
        <circle cx="236" cy="262" r="2.5" fill="#4ade80" className="led" />
      </g>

      {/* desk */}
      <rect x="36" y="268" width="288" height="12" rx="5" fill="#27272a" />
      <rect x="56" y="280" width="10" height="34" rx="3" fill="#1f1f23" />
      <rect x="294" y="280" width="10" height="34" rx="3" fill="#1f1f23" />

      {/* mug */}
      <g transform="translate(276 238)">
        <rect width="22" height="30" rx="4" fill="#4ade80" />
        <path d="M22 8 C31 8 31 22 22 22" fill="none" stroke="#4ade80" strokeWidth="4" />
        <path className="steam s1" d="M6 -4 C2 -10 10 -14 6 -22" fill="none" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
        <path className="steam s2" d="M15 -4 C11 -10 19 -14 15 -22" fill="none" stroke="#71717a" strokeWidth="2" strokeLinecap="round" />
      </g>
    </svg>
  );
}
