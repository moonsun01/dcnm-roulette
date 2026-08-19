"use client";

import { GAME_TITLE } from "@/lib/slotConfig";
import { useSlotMachine } from "@/hooks/useSlotMachine";
import SlotReel from "./SlotReel";
import SlotLever from "./SlotLever";
import ResultDisplay from "./ResultDisplay";

const [TITLE_LINE_1, ...titleRestWords] = GAME_TITLE.split(" ");
const TITLE_LINE_2 = titleRestWords.join(" ");

interface SlotMachineProps {
  onBack: () => void;
}

export default function SlotMachine({ onBack }: SlotMachineProps) {
  const { status, reels, tier, spinToken, hasFreeSpin, spin, finishReel } = useSlotMachine();
  const isSpinning = status === "spinning";
  const showResult = status === "result" && tier !== null;
  const shellClass =
    showResult && tier !== "lose" ? `cabinet-shell cabinet-shell-${tier}` : "cabinet-shell";

  return (
    <div className="slot-cabinet-frame">
      <button type="button" className="back-button" onClick={onBack} disabled={isSpinning}>
        ← 다시 선택하기
      </button>
      <div className={shellClass}>
        <div className="cabinet-arch">
          <div className="cabinet-lights" aria-hidden="true">
            {Array.from({ length: 10 }).map((_, i) => (
              <span key={i} className="cabinet-bulb" style={{ animationDelay: `${i * 0.09}s` }} />
            ))}
          </div>
          <h1 className="cabinet-marquee-title">
            <span>{TITLE_LINE_1}</span>
            <span>{TITLE_LINE_2}</span>
          </h1>
        </div>

        <div className="cabinet-body">
          <div className="cabinet-screen-frame">
            <div className="reel-window">
              <div className="win-line" aria-hidden="true" />
              {reels.map((reel, i) => (
                <SlotReel
                  key={i}
                  strip={reel.strip}
                  offsetIndex={reel.offsetIndex}
                  transitioning={reel.transitioning}
                  durationMs={reel.durationMs}
                  stopped={reel.stopped}
                  onSpinEnd={() => finishReel(i)}
                />
              ))}
              {showResult && <ResultDisplay tier={tier} />}
            </div>
          </div>

          <div className="cabinet-control-panel">
            <div className="control-readout">
              <span className="control-readout-label">CREDIT</span>
              <span className="control-readout-value">∞</span>
            </div>
            <div className="control-jackpot-plate">JACKPOT</div>
            <div className="control-readout">
              <span className="control-readout-label">COIN</span>
              <span className="control-readout-value">01</span>
            </div>
          </div>

          {hasFreeSpin && !isSpinning && (
            <div className="free-spin-banner" role="status">
              🎁 FREE SPIN 사용 가능! 다시 SPIN을 눌러주세요
            </div>
          )}

          <button
            type="button"
            className={hasFreeSpin && !isSpinning ? "spin-button spin-button-free" : "spin-button"}
            onClick={spin}
            disabled={isSpinning}
            aria-busy={isSpinning}
          >
            {isSpinning ? "SPINNING..." : hasFreeSpin ? "FREE SPIN" : "SPIN"}
          </button>

          <div className="cabinet-prize-panel">
            <span className="cabinet-prize-slot" aria-hidden="true" />
            <span className="cabinet-prize-label">PRIZE OUT</span>
          </div>
        </div>
      </div>

      <SlotLever isSpinning={isSpinning} spinToken={spinToken} onPull={spin} />
    </div>
  );
}
