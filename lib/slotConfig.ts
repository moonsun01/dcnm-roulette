// ============================================================
// 슬롯머신 설정 파일
// 코드를 몰라도 이 파일의 숫자/문구만 바꾸면 게임을 조정할 수 있습니다.
// ============================================================

export const GAME_TITLE = "DC&M LUCKY SLOT";

export type SymbolId =
  | "computer"
  | "cherry"
  | "lemon"
  | "watermelon"
  | "grape"
  | "orange";

export interface SlotSymbolConfig {
  id: SymbolId;
  emoji: string;
  // 나중에 이미지로 교체하려면 여기에 경로를 적으세요.
  // 1) public/symbols/ 폴더에 이미지 파일(png, svg 등)을 넣고
  // 2) 예: image: "/symbols/cherry.png" 처럼 경로를 채우면 이모지 대신 표시됩니다.
  image?: string;
  // 이 심볼이 릴에 등장할 상대적 확률(가중치). 숫자가 클수록 자주 나옵니다.
  weight: number;
}

// --- 심볼 목록: 여기서 이모지 / 이미지 / 등장 확률을 관리합니다 ---
export const SYMBOLS: SlotSymbolConfig[] = [
  { id: "computer", emoji: "💻", weight: 6 },
  { id: "cherry", emoji: "🍒", weight: 16 },
  { id: "lemon", emoji: "🍋", weight: 16 },
  { id: "watermelon", emoji: "🍉", weight: 16 },
  { id: "grape", emoji: "🍇", weight: 16 },
  { id: "orange", emoji: "🍊", weight: 16 },
];

// JACKPOT을 만드는 심볼 (이 심볼 3개가 WIN LINE에 나오면 JACKPOT)
export const JACKPOT_SYMBOL_ID: SymbolId = "computer";

// --- 등급별 당첨 확률 ---
// 네 숫자의 합이 1이 아니어도 자동으로 비율 계산되니, 편하게 숫자만 바꾸면 됩니다.
// 예: 잭팟을 더 자주 터뜨리고 싶으면 jackpot 값을 키우세요.
export const RESULT_PROBABILITY = {
  jackpot: 0.02, // JACKPOT: 컴퓨터 3개 (2%)
  win: 0.18, // WIN: 같은 과일 3개 (18%)
  bonus: 0.2, // BONUS: 같은 심볼 2개 + 다른 심볼 1개, 무료 재도전 1회 (20%)
  lose: 0.6, // TRY AGAIN: 그 외 (60%)
};

// --- 릴 개수 / 애니메이션 속도 ---
export const REEL_COUNT = 3;

// 릴이 회전하는 동안 지나가는 임시 심볼 개수 (많을수록 오래 도는 느낌이 강해짐)
export const STRIP_FILLER_COUNT = 26;

// 첫 번째 릴이 멈추기까지 걸리는 시간(ms)
export const SPIN_BASE_DURATION_MS = 2600;

// 릴이 순서대로 멈추는 간격(ms).
// 2번 릴은 (BASE + 간격), 3번 릴은 (BASE + 간격 * 2) 후에 멈춥니다.
export const REEL_STOP_INTERVAL_MS = 400;
