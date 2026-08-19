import type { ResultTier } from "@/lib/slotLogic";
import Confetti from "./Confetti";

interface ResultDisplayProps {
  tier: ResultTier | null;
}

const TIER_TEXT: Record<ResultTier, { main: string; sub?: string }> = {
  jackpot: { main: "JACKPOT!" },
  win: { main: "WIN!" },
  bonus: { main: "BONUS!", sub: "FREE SPIN!" },
  lose: { main: "TRY AGAIN!" },
};

export default function ResultDisplay({ tier }: ResultDisplayProps) {
  if (!tier) return null;

  const { main, sub } = TIER_TEXT[tier];

  return (
    <div className={`result-overlay result-overlay-${tier}`}>
      {tier !== "lose" && <Confetti variant={tier} />}
      <span className="result-overlay-text">
        {main}
        {sub && <span className="result-overlay-subtext">{sub}</span>}
      </span>
    </div>
  );
}
