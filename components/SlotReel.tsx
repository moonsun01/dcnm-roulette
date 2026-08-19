import { SYMBOLS, type SymbolId } from "@/lib/slotConfig";

function findSymbol(id: SymbolId) {
  return SYMBOLS.find((s) => s.id === id) ?? SYMBOLS[0];
}

interface SlotReelProps {
  strip: SymbolId[];
  offsetIndex: number;
  transitioning: boolean;
  durationMs: number;
  stopped: boolean;
  onSpinEnd: () => void;
}

export default function SlotReel({
  strip,
  offsetIndex,
  transitioning,
  durationMs,
  stopped,
  onSpinEnd,
}: SlotReelProps) {
  return (
    <div className={stopped ? "reel-viewport reel-stopped" : "reel-viewport"}>
      <div
        className="reel-strip"
        style={{
          transform: `translateY(calc(var(--cell) * ${-offsetIndex}))`,
          transitionDuration: transitioning ? `${durationMs}ms` : "0ms",
        }}
        onTransitionEnd={(e) => {
          if (e.propertyName === "transform") onSpinEnd();
        }}
      >
        {strip.map((id, i) => {
          const symbol = findSymbol(id);
          return (
            <div className="reel-cell" key={i}>
              {symbol.image ? (
                // eslint-disable-next-line @next/next/no-img-element -- 로컬 public/ 경로만 사용, next/image 불필요
                <img src={symbol.image} alt={symbol.id} className="reel-symbol-image" />
              ) : (
                <span className="reel-symbol-emoji">{symbol.emoji}</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
