"use client";

interface ModeSelectProps {
  onSelectMachine: () => void;
  onSelectHuman: () => void;
}

export default function ModeSelect({ onSelectMachine, onSelectHuman }: ModeSelectProps) {
  return (
    <div className="mode-select">
      <div className="mode-select-header">
        <h1 className="mode-select-title">WHO WILL DECIDE YOUR LUCK?</h1>
        <p className="mode-select-subtitle">당신의 운명을 결정할 상대를 선택하세요.</p>
      </div>

      <div className="mode-select-grid">
        <button
          type="button"
          className="mode-card mode-card-machine"
          onClick={onSelectMachine}
        >
          <span className="mode-card-icon" aria-hidden="true">🎰</span>
          <span className="mode-card-title">MACHINE</span>
          <span className="mode-card-desc">컴퓨터가 당신의 운을 결정합니다.</span>
        </button>

        <button
          type="button"
          className="mode-card mode-card-human"
          onClick={onSelectHuman}
        >
          <span className="mode-card-icon" aria-hidden="true">🖐️</span>
          <span className="mode-card-title">HUMAN</span>
          <span className="mode-card-desc">DC&amp;M 부원이 직접 당신의 운을 결정합니다.</span>
        </button>
      </div>
    </div>
  );
}
