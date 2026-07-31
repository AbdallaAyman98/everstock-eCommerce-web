'use client';
import { useEffect, useRef } from 'react';
import '../styles/hero-section-style.css';

export function HeroSection() {
  const wordRef = useRef<HTMLSpanElement>(null);
  const eyeRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const mainWords = ['fresh.', 'daily.', 'fast.', 'yours.', 'better.'];
    const eyeWords = ['FRESH','Daily', 'GOOD', 'PURE'];
    let idx = 0;

    const animOut = (el: HTMLSpanElement, cb: () => void) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(-8px)';
      setTimeout(cb, 300);
    };

    const animIn = (el: HTMLSpanElement) => {
      el.style.transition = 'none';
      el.style.transform = 'translateY(8px)';
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          el.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        })
      );
    };

    const cycle = () => {
      idx = (idx + 1) % mainWords.length;
      if (wordRef.current) animOut(wordRef.current, () => { if (wordRef.current) { wordRef.current.textContent = mainWords[idx]; animIn(wordRef.current); } });
      if (eyeRef.current)  animOut(eyeRef.current,  () => { if (eyeRef.current)  { eyeRef.current.textContent  = eyeWords[idx];  animIn(eyeRef.current);  } });
    };

    const timer = setTimeout(() => {
      const interval = setInterval(cycle, 2400);
      return () => clearInterval(interval);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="hero__container" id="hero_container">

      {/* Scoped bounce-in keyframes for the oranges */}
      <style>{`
        @keyframes hero-orange-bounce {
          0%   { opacity: 0; transform: translateY(-180px) scale(0.55); }
          38%  { opacity: 1; transform: translateY(0)      scale(1.06); }
          52%  { transform: translateY(-34px) scale(0.94); }
          66%  { transform: translateY(0)     scale(1.05); }
          78%  { transform: translateY(-14px) scale(0.97); }
          88%  { transform: translateY(0)     scale(1.02); }
          96%  { transform: translateY(-4px); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .hero__orange {
          transform-box: fill-box;
          transform-origin: 50% 50%;
          opacity: 0;
          animation: hero-orange-bounce 1.1s ease-out both;
        }
        .hero__orange--1 { animation-delay: 0.9s; }
        .hero__orange--2 { animation-delay: 1.05s; }
        .hero__orange--3 { animation-delay: 1.2s; }

        @media (prefers-reduced-motion: reduce) {
          .hero__orange {
            animation: none;
            opacity: 1;
          }
        }
      `}</style>

      {/* Accent blobs */}
      <span className="hero__blob hero__blob--tr" />
      <span className="hero__blob hero__blob--tr2" />
      <span className="hero__blob hero__blob--bl" />

      {/* Dot rail */}
      <div className="hero__dots" aria-hidden="true">
        {Array.from({ length: 9 }).map((_, i) => <span key={i} className="hero__dot" />)}
      </div>

      {/* ── LEFT COPY ── */}
      <div className="hero__copy">

        {/* Eyebrow pill */}
        <div className="hero__eyebrow">
          <span ref={eyeRef} className="hero__eyebrow-cycle">FRESH</span>
          <span className="hero__eyebrow-sep" />
          <span>LOCAL</span>
          <span className="hero__eyebrow-sep" />
          <span>FAST</span>
        </div>

        {/* Headline */}
        <h1 className="hero__headline">
          <span className="hero__hl-line hero__hl-line--1">Fresh groceries,</span>
          <span className="hero__hl-line hero__hl-line--2">
            delivered{' '}
            <span ref={wordRef} className="hero__hl-orange">fresh.</span>
          </span>
        </h1>

        {/* Sub */}
        <p className="hero__sub">
          Premium produce and pantry staples, at your door
          <br />within hours. No queues, no compromise.
        </p>

        {/* Trust badges */}
        <ul className="hero__trust" aria-label="Delivery promises">
          {[
            'Free delivery over EGP 400',
            'No minimum order',
            '100% fresh guarantee',
          ].map((t) => (
            <li key={t} className="hero__trust-item">
              <span className="hero__trust-diamond" aria-hidden="true">&#9670;</span>
              {t}
            </li>
          ))}
        </ul>
      </div>

      {/* ── RIGHT ILLUSTRATION ── */}
      <div className="hero__scene" aria-hidden="true">
        <svg
          viewBox="0 0 360 340"
          xmlns="http://www.w3.org/2000/svg"
          className="hero__svg"
        >
          <defs>
            <linearGradient id="hbagG" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2D6622" />
              <stop offset="100%" stopColor="#12360A" />
            </linearGradient>
            <linearGradient id="hmilkG" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F0ECEC" />
              <stop offset="100%" stopColor="#E2DEDE" />
            </linearGradient>
            <linearGradient id="hbrdG" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#C8804A" />
              <stop offset="100%" stopColor="#A86030" />
            </linearGradient>
            <linearGradient id="hor1" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#F4793B" />
              <stop offset="100%" stopColor="#D95F22" />
            </linearGradient>
            <linearGradient id="hor2" x1="20%" y1="15%" x2="80%" y2="85%">
              <stop offset="0%" stopColor="#E86C28" />
              <stop offset="100%" stopColor="#C85018" />
            </linearGradient>
            <linearGradient id="hlfG" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4EAA38" />
              <stop offset="100%" stopColor="#12360A" />
            </linearGradient>
            <linearGradient id="hshad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#12360A" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#12360A" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Shadow */}
          <ellipse cx="178" cy="308" rx="162" ry="12" fill="url(#hshad)" />
          <line x1="16" y1="292" x2="344" y2="292" stroke="#12360A" strokeWidth="0.5" opacity="0.08" />

          {/* Bag */}
          <g className="hgi hgi--1 hfl hfl--b">
            <rect x="80" y="148" width="96" height="140" rx="8" fill="url(#hbagG)" />
            {[98,116,134,152,170].map(x => <line key={x} x1={x} y1="148" x2={x} y2="288" stroke="#3E7A2C" strokeWidth="1.2" opacity="0.35" />)}
            {[168,192,216,240,264].map(y => <line key={y} x1="80" y1={y} x2="176" y2={y} stroke="#3E7A2C" strokeWidth="1" opacity="0.28" />)}
            <path d="M104 148 Q104 120 128 116 Q152 112 152 148" fill="none" stroke="#1A4410" strokeWidth="7" strokeLinecap="round" />
            <rect x="80" y="142" width="96" height="14" rx="4" fill="#1A4410" opacity="0.7" />
            <circle cx="128" cy="234" r="14" fill="#F4793B" opacity="0.88" />
            <circle cx="128" cy="234" r="8" fill="#FFF8F2" opacity="0.6" />
            <text x="128" y="238" fontFamily="Arial,sans-serif" fontSize="8" fill="#12360A" textAnchor="middle" fontWeight="700" opacity="0.7">ES</text>
          </g>

          {/* Leaves */}
          <g className="hgi hgi--2 hfl hfl--b">
            <rect x="124" y="96" width="5" height="58" rx="2.5" fill="#1A4410" opacity="0.6" />
            <path d="M127 98 Q168 72 180 96 Q160 110 127 116 Z" fill="url(#hlfG)" opacity="0.95" />
            <path d="M127 98 Q86 72 74 96 Q94 110 127 116 Z" fill="#2E8A1C" opacity="0.88" />
            <path d="M127 110 Q164 86 174 112 Q155 122 127 128 Z" fill="#12360A" opacity="0.7" />
            <path d="M127 110 Q90 88 80 114 Q99 124 127 130 Z" fill="#3D8A2A" opacity="0.82" />
            <path d="M129 96 Q140 64 148 86 Q138 96 129 100 Z" fill="#4EAA38" opacity="0.88" />
            <path d="M125 96 Q114 64 106 86 Q116 96 125 100 Z" fill="#3D8A2A" opacity="0.78" />
          </g>

          {/* Milk */}
          <g className="hgi hgi--3 hfl hfl--a">
            <rect x="192" y="162" width="58" height="128" rx="5" fill="url(#hmilkG)" />
            <polygon points="192,162 221,132 250,162" fill="#DDDADA" />
            <line x1="217" y1="134" x2="230" y2="152" stroke="#FAFAFA" strokeWidth="2" opacity="0.7" />
            <rect x="192" y="202" width="58" height="28" fill="#12360A" opacity="0.86" />
            <rect x="200" y="208" width="40" height="3.5" rx="1.7" fill="#FFF8F2" opacity="0.72" />
            <rect x="204" y="216" width="28" height="2.5" rx="1.2" fill="#FFF8F2" opacity="0.5" />
            <rect x="197" y="167" width="9" height="30" rx="4" fill="#FFFFFF" opacity="0.3" />
          </g>

          {/* Bread */}
          <g className="hgi hgi--4 hfl hfl--c">
            <ellipse cx="302" cy="283" rx="46" ry="9" fill="#12360A" opacity="0.06" />
            <path d="M262 278 Q262 228 302 222 Q342 228 342 278 Z" fill="url(#hbrdG)" />
            <ellipse cx="302" cy="244" rx="40" ry="24" fill="#BC7844" />
            <path d="M280 254 Q302 242 324 254" fill="none" stroke="#905830" strokeWidth="2" opacity="0.45" />
            <path d="M285 266 Q302 256 319 266" fill="none" stroke="#905830" strokeWidth="1.5" opacity="0.35" />
            <ellipse cx="288" cy="236" rx="11" ry="7" fill="#D49060" opacity="0.45" />
            <rect x="262" y="271" width="80" height="13" rx="4" fill="#A06030" />
          </g>

          {/* Oranges — each one bounces in separately */}
          <g className="hgi hgi--5">
            <g className="hero__orange hero__orange--1">
              <circle cx="68" cy="272" r="26" fill="url(#hor1)" />
              <circle cx="59" cy="263" r="7" fill="#F89868" opacity="0.35" />
              <circle cx="68" cy="247" r="3.5" fill="#C85020" opacity="0.55" />
              <path d="M68 244 Q77 236 81 242 Q75 247 68 245 Z" fill="#2E7A1C" />
            </g>
            <g className="hero__orange hero__orange--2">
              <circle cx="112" cy="282" r="20" fill="url(#hor2)" />
              <circle cx="105" cy="275" r="5" fill="#F4A060" opacity="0.32" />
              <circle cx="112" cy="263" r="2.5" fill="#B84818" opacity="0.55" />
              <path d="M112 261 Q119 254 123 259 Q118 264 112 262 Z" fill="#3D8A2A" />
            </g>
            <g className="hero__orange hero__orange--3">
              <circle cx="88" cy="292" r="14" fill="#F4793B" opacity="0.85" />
            </g>
          </g>

          {/* Herbs */}
          <g className="hgi hgi--6">
            <path d="M30 300 Q40 292 46 300 Q40 305 30 302 Z" fill="#3D8A2A" opacity="0.5" />
            <path d="M18 295 Q28 288 33 295 Q27 300 18 297 Z" fill="#2E7A1C" opacity="0.42" />
            <path d="M210 298 Q217 292 222 298 Q217 303 210 300 Z" fill="#4A9A35" opacity="0.4" />
            <path d="M338 290 Q345 284 350 290 Q345 295 338 292 Z" fill="#3D8A2A" opacity="0.38" />
            <circle cx="154" cy="300" r="4" fill="#3D8A2A" opacity="0.22" />
            <circle cx="246" cy="302" r="3.5" fill="#3D8A2A" opacity="0.2" />
          </g>

          <circle cx="344" cy="32" r="26" fill="#F4793B" opacity="0.06" />
          <circle cx="344" cy="32" r="15" fill="#F4793B" opacity="0.06" />
        </svg>
      </div>
    </div>
  );
}