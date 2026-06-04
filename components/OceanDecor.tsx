"use client";

import { useEffect, useState } from "react";

export function OceanDecor() {
  const [bubbles, setBubbles] = useState<{ id: number; left: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const b = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      left: 5 + Math.random() * 90,
      size: 8 + Math.random() * 20,
      duration: 5 + Math.random() * 8,
      delay: Math.random() * 6,
    }));
    setBubbles(b);
  }, []);

  return (
    <div className="pointer-events-none select-none" aria-hidden="true">
      {/* 스폰지밥 - 왼쪽 상단 */}
      <div className="fixed top-8 left-6 bob-anim" style={{ animationDelay: "0s" }}>
        <SpongeBobSvg size={70} />
      </div>
      {/* 뚱이 - 오른쪽 상단 */}
      <div className="fixed top-8 right-6 wiggle-anim" style={{ animationDelay: "0.5s" }}>
        <PatrickSvg size={65} />
      </div>
      {/* 불가사리 - 왼쪽 하단 */}
      <div className="fixed bottom-16 left-8 bob-anim" style={{ animationDelay: "1s" }}>
        <StarfishSvg size={30} />
      </div>
      {/* 거품들 */}
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="bubble-anim"
          style={{
            left: `${b.left}%`,
            bottom: 0,
            width: b.size,
            height: b.size,
            animationDuration: `${b.duration}s`,
            animationDelay: `${b.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

function SpongeBobSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.2} viewBox="0 0 60 72" fill="none">
      {/* 몸통 */}
      <rect x="10" y="20" width="40" height="45" rx="8" fill="#FFE000" stroke="#E6C800" strokeWidth="1.5" />
      {/* 눈 흰자 */}
      <ellipse cx="22" cy="30" rx="8" ry="9" fill="white" stroke="#ccc" strokeWidth="0.5" />
      <ellipse cx="38" cy="30" rx="8" ry="9" fill="white" stroke="#ccc" strokeWidth="0.5" />
      {/* 눈동자 */}
      <ellipse cx="24" cy="31" rx="4" ry="5" fill="#4a90d9" />
      <ellipse cx="40" cy="31" rx="4" ry="5" fill="#4a90d9" />
      <circle cx="25" cy="30" r="2" fill="#1a1a1a" />
      <circle cx="41" cy="30" r="2" fill="#1a1a1a" />
      <circle cx="26" cy="28.5" r="1" fill="white" />
      <circle cx="42" cy="28.5" r="1" fill="white" />
      {/* 코 */}
      <ellipse cx="30" cy="38" rx="3" ry="4" fill="#E6A800" />
      {/* 입 - 웃음 */}
      <path d="M20 46 Q30 55 40 46" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* 이빨 */}
      <rect x="24" y="46" width="5" height="5" rx="1" fill="white" />
      <rect x="31" y="46" width="5" height="5" rx="1" fill="white" />
      {/* 뺨 홍조 */}
      <ellipse cx="16" cy="42" rx="4" ry="3" fill="#FF9999" opacity="0.5" />
      <ellipse cx="44" cy="42" rx="4" ry="3" fill="#FF9999" opacity="0.5" />
      {/* 구멍 패턴 */}
      <circle cx="18" cy="50" r="2" fill="#E6C800" opacity="0.6" />
      <circle cx="30" cy="55" r="2.5" fill="#E6C800" opacity="0.6" />
      <circle cx="42" cy="50" r="2" fill="#E6C800" opacity="0.6" />
      <circle cx="24" cy="60" r="1.8" fill="#E6C800" opacity="0.6" />
      <circle cx="36" cy="60" r="1.8" fill="#E6C800" opacity="0.6" />
      {/* 팬티 */}
      <rect x="10" y="55" width="40" height="10" rx="2" fill="#8B4513" opacity="0.3" />
      {/* 넥타이 */}
      <path d="M28 48 L30 58 L32 48" fill="#FF0000" stroke="#CC0000" strokeWidth="0.5" />
      {/* 머리 */}
      <rect x="12" y="6" width="36" height="18" rx="8" fill="#FFE000" stroke="#E6C800" strokeWidth="1.5" />
      {/* 속눈썹 */}
      <line x1="16" y1="21" x2="14" y2="17" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="20" y1="20" x2="19" y2="16" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="40" y1="20" x2="41" y2="16" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="44" y1="21" x2="46" y2="17" stroke="#1a1a1a" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function PatrickSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size * 1.1} viewBox="0 0 60 66" fill="none">
      {/* 몸통 - 별 모양 핑크 */}
      <ellipse cx="30" cy="40" rx="24" ry="20" fill="#FF9EC4" stroke="#FF6FA8" strokeWidth="1.5" />
      {/* 팔 */}
      <ellipse cx="8" cy="35" rx="7" ry="5" fill="#FF9EC4" stroke="#FF6FA8" strokeWidth="1" transform="rotate(-20 8 35)" />
      <ellipse cx="52" cy="35" rx="7" ry="5" fill="#FF9EC4" stroke="#FF6FA8" strokeWidth="1" transform="rotate(20 52 35)" />
      {/* 머리 */}
      <ellipse cx="30" cy="22" rx="18" ry="16" fill="#FF9EC4" stroke="#FF6FA8" strokeWidth="1.5" />
      {/* 눈 */}
      <ellipse cx="22" cy="19" rx="5" ry="6" fill="white" />
      <ellipse cx="38" cy="19" rx="5" ry="6" fill="white" />
      <circle cx="23" cy="20" r="3" fill="#1a1a1a" />
      <circle cx="39" cy="20" r="3" fill="#1a1a1a" />
      <circle cx="24" cy="18.5" r="1.2" fill="white" />
      <circle cx="40" cy="18.5" r="1.2" fill="white" />
      {/* 멍청한 표정 - 처진 입 */}
      <path d="M22 30 Q30 27 38 30" stroke="#1a1a1a" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* 배꼽 */}
      <circle cx="30" cy="45" r="3" fill="#FF6FA8" />
      {/* 바지 */}
      <rect x="14" y="52" width="32" height="10" rx="4" fill="#8B5E3C" opacity="0.4" />
      {/* 눈썹 */}
      <path d="M18 13 Q22 10 26 13" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M34 13 Q38 10 42 13" stroke="#1a1a1a" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function StarfishSvg({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path
        d="M20 4 L23 15 L34 12 L27 21 L34 30 L23 27 L20 38 L17 27 L6 30 L13 21 L6 12 L17 15 Z"
        fill="#FF6FA8"
        stroke="#CC4488"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}
