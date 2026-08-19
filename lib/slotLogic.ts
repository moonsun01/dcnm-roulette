import {
  JACKPOT_SYMBOL_ID,
  REEL_COUNT,
  RESULT_PROBABILITY,
  STRIP_FILLER_COUNT,
  SYMBOLS,
  type SlotSymbolConfig,
  type SymbolId,
} from "./slotConfig";

export type ResultTier = "jackpot" | "win" | "bonus" | "lose";

export interface SpinOutcome {
  tier: ResultTier;
  line: SymbolId[]; // 가운데 WIN LINE에 최종적으로 멈출 심볼
  strips: SymbolId[][]; // 릴별 전체 스트립(필러 + top/middle/bottom)
  finalIndex: number; // strip에서 top 심볼의 인덱스 (middle = +1, bottom = +2)
}

function pickFromPool(pool: SlotSymbolConfig[]): SymbolId {
  const total = pool.reduce((sum, s) => sum + s.weight, 0);
  let r = Math.random() * total;
  for (const s of pool) {
    r -= s.weight;
    if (r <= 0) return s.id;
  }
  return pool[pool.length - 1].id;
}

function pickWeightedSymbol(excludeIds: SymbolId[] = []): SymbolId {
  const pool = SYMBOLS.filter((s) => !excludeIds.includes(s.id));
  return pickFromPool(pool.length > 0 ? pool : SYMBOLS);
}

function pickTier(): ResultTier {
  const entries = Object.entries(RESULT_PROBABILITY) as [ResultTier, number][];
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let r = Math.random() * total;
  for (const [tier, weight] of entries) {
    r -= weight;
    if (r <= 0) return tier;
  }
  return entries[entries.length - 1][0];
}

function buildLine(tier: ResultTier): SymbolId[] {
  if (tier === "jackpot") {
    return Array.from({ length: REEL_COUNT }, () => JACKPOT_SYMBOL_ID);
  }

  if (tier === "win") {
    const symbol = pickWeightedSymbol([JACKPOT_SYMBOL_ID]);
    return Array.from({ length: REEL_COUNT }, () => symbol);
  }

  if (tier === "bonus") {
    const pairSymbol = pickWeightedSymbol();
    const oddSymbol = pickWeightedSymbol([pairSymbol]);
    const oddPosition = Math.floor(Math.random() * REEL_COUNT);
    return Array.from({ length: REEL_COUNT }, (_, i) =>
      i === oddPosition ? oddSymbol : pairSymbol
    );
  }

  // lose: 모든 릴이 서로 다른 심볼이어야 한다
  const line: SymbolId[] = [];
  for (let i = 0; i < REEL_COUNT; i++) {
    line.push(pickWeightedSymbol(line));
  }
  return line;
}

function buildStrip(finalSymbol: SymbolId): { strip: SymbolId[]; finalIndex: number } {
  const filler = Array.from({ length: STRIP_FILLER_COUNT }, () => pickWeightedSymbol());
  const top = pickWeightedSymbol();
  const bottom = pickWeightedSymbol();
  return { strip: [...filler, top, finalSymbol, bottom], finalIndex: filler.length };
}

export function generateSpin(): SpinOutcome {
  const tier = pickTier();
  const line = buildLine(tier);
  const built = line.map((symbol) => buildStrip(symbol));

  return {
    tier,
    line,
    strips: built.map((b) => b.strip),
    finalIndex: built[0].finalIndex,
  };
}
