"use client";

import { useState } from "react";

interface ConfettiProps {
  variant?: "bonus" | "win" | "jackpot";
}

const COLORS = ["#ffd76a", "#e8c25a", "#c81c34", "#f4e9cf", "#7a1f16"];

const PIECE_COUNT: Record<NonNullable<ConfettiProps["variant"]>, number> = {
  bonus: 14,
  win: 34,
  jackpot: 80,
};

function createPieces(count: number) {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 0.6,
    duration: 1.8 + Math.random() * 1.4,
    color: COLORS[i % COLORS.length],
    rotate: Math.random() * 360,
    drift: (Math.random() - 0.5) * 140,
  }));
}

export default function Confetti({ variant = "win" }: ConfettiProps) {
  const count = PIECE_COUNT[variant];

  // 모달이 열릴 때 한 번만 생성되면 되므로 지연 초기화된 state로 보관한다
  // (useMemo는 순수해야 하므로 Math.random을 이 안에서 호출할 수 없다).
  const [pieces] = useState(() => createPieces(count));

  return (
    <div
      className={variant === "jackpot" ? "confetti-layer confetti-jackpot" : "confetti-layer"}
      aria-hidden="true"
    >
      {pieces.map((p) => (
        <span
          key={p.id}
          className="confetti-piece"
          style={
            {
              left: `${p.left}%`,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              backgroundColor: p.color,
              transform: `rotate(${p.rotate}deg)`,
              "--drift": `${p.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
