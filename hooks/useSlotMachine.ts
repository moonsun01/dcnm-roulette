"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  REEL_COUNT,
  REEL_STOP_INTERVAL_MS,
  SPIN_BASE_DURATION_MS,
  SYMBOLS,
  type SymbolId,
} from "@/lib/slotConfig";
import { generateSpin, type ResultTier } from "@/lib/slotLogic";

export type SlotStatus = "idle" | "spinning" | "result";

export interface ReelViewState {
  strip: SymbolId[];
  offsetIndex: number;
  transitioning: boolean;
  durationMs: number;
  stopped: boolean;
}

// 대기 화면(스핀 전) 심볼은 서버와 클라이언트가 항상 같은 결과를 그려야 하므로
// Math.random()이 아닌 고정된 배치를 쓴다. 릴마다 시작 오프셋을 다르게 줘서
// 스핀하기 전부터 WIN LINE이 우연히 맞은 것처럼 보이지 않게 한다.
function buildIdleReelState(): ReelViewState[] {
  return Array.from({ length: REEL_COUNT }, (_, reelIndex) => ({
    strip: Array.from(
      { length: REEL_COUNT },
      (_, row) => SYMBOLS[(row + reelIndex * 2) % SYMBOLS.length].id
    ),
    offsetIndex: 0,
    transitioning: false,
    durationMs: 0,
    stopped: true,
  }));
}

export function useSlotMachine() {
  const [status, setStatus] = useState<SlotStatus>("idle");
  const [reels, setReels] = useState<ReelViewState[]>(buildIdleReelState);
  const [tier, setTier] = useState<ResultTier | null>(null);
  const [spinToken, setSpinToken] = useState(0);
  // BONUS 결과가 나오면 true가 되고, 참가자가 다음 스핀(SPIN 버튼/레버)을
  // 사용하는 순간 소비된다. 그 스핀이 다시 BONUS이면 또 true로 세팅된다.
  const [hasFreeSpin, setHasFreeSpin] = useState(false);

  // state 갱신은 비동기이므로, 연타 방지는 즉시 반영되는 ref로 판단한다.
  const isSpinningRef = useRef(false);
  const finalIndexRef = useRef(0);
  const tierRef = useRef<ResultTier | null>(null);

  const spin = useCallback(() => {
    if (isSpinningRef.current) return;
    isSpinningRef.current = true;

    // 이번 스핀이 무료 재도전이었다면 여기서 소비한다.
    setHasFreeSpin(false);

    const outcome = generateSpin();
    finalIndexRef.current = outcome.finalIndex;
    tierRef.current = outcome.tier;

    setTier(outcome.tier);
    setStatus("spinning");
    setReels(
      outcome.strips.map((strip, i) => ({
        strip,
        offsetIndex: 0,
        transitioning: false,
        durationMs: SPIN_BASE_DURATION_MS + i * REEL_STOP_INTERVAL_MS,
        stopped: false,
      }))
    );
    setSpinToken((t) => t + 1);
  }, []);

  // 새 스트립을 0번 위치(전환 없음)로 먼저 그린 뒤,
  // 다음 프레임에 목표 위치로 전환을 걸어야 "0 -> 목표" 애니메이션이 실제로 재생된다.
  useEffect(() => {
    if (spinToken === 0) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setReels((prev) =>
          prev.map((r) => ({ ...r, offsetIndex: finalIndexRef.current, transitioning: true }))
        );
      });
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [spinToken]);

  const finishReel = useCallback((index: number) => {
    setReels((prev) => {
      if (!prev[index] || prev[index].stopped) return prev;
      const next = [...prev];
      next[index] = { ...next[index], stopped: true };
      return next;
    });
    if (index === REEL_COUNT - 1) {
      isSpinningRef.current = false;
      setStatus("result");
      if (tierRef.current === "bonus") {
        setHasFreeSpin(true);
      }
    }
  }, []);

  return { status, reels, tier, spinToken, hasFreeSpin, spin, finishReel };
}
