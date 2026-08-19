interface HumanModeProps {
  onBack: () => void;
}

export default function HumanMode({ onBack }: HumanModeProps) {
  return (
    <div className="human-mode">
      <button type="button" className="back-button" onClick={onBack}>
        ← 다시 선택하기
      </button>

      <h1 className="human-mode-title">HUMAN MODE SELECTED</h1>

      <div className="human-mode-panel">
        <p className="human-mode-message">
          축하합니다!
          <br />
          당신은 최첨단 기계 대신
          <br />
          DC&amp;M 인간 랜덤 생성기를 선택하셨습니다.
        </p>

        <p className="human-mode-cta">
          주변의 DC&amp;M 부원에게 이 화면을 보여주세요!
        </p>

        <p className="human-mode-instruction">
          부원이 직접 당신의 운명을 결정해드립니다.
        </p>
      </div>

      <p className="human-mode-powered">100% HUMAN POWERED</p>
    </div>
  );
}
