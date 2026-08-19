interface SlotLeverProps {
  isSpinning: boolean;
  spinToken: number;
  onPull: () => void;
}

export default function SlotLever({ isSpinning, spinToken, onPull }: SlotLeverProps) {
  return (
    <button
      type="button"
      className="slot-lever"
      onClick={onPull}
      disabled={isSpinning}
      aria-label="레버를 당겨서 슬롯머신 시작"
    >
      <span className="lever-mount" aria-hidden="true" />
      <span
        key={spinToken}
        className={isSpinning ? "lever-arm lever-arm-pull" : "lever-arm"}
        aria-hidden="true"
      >
        <span className="lever-rod" />
        <span className="lever-knob" />
      </span>
    </button>
  );
}
