# DC&M Lucky Slot

대학교 컴퓨터공학부 학술동아리 DC&M의 동아리 박람회용 미니게임.

참가자가 MACHINE 또는 HUMAN 모드 중 하나를 선택하는 게임이다.

## Game Modes

### MACHINE

컴퓨터 슬롯머신 게임.

3개의 슬롯 릴을 돌려 결과를 확인한다.

### HUMAN

DC&M 부원이 직접 게임을 진행하는 HUMAN MODE.

화면 안내에 따라 주변 DC&M 부원에게 요청하면 된다.

---

## Slot Machine Rules

* 💻 💻 💻 → `JACKPOT!`

  * 간식 3개
* 같은 과일 3개 → `WIN!`

  * 간식 1개
* 같은 심볼 2개 → `BONUS! / FREE SPIN!`

  * 한 번 더 플레이
* 나머지 → `TRY AGAIN!`

확률:

* JACKPOT: 2%
* WIN: 18%
* BONUS: 20%
* TRY AGAIN: 60%

## Symbols

* 💻 Computer
* 🍒 Cherry
* 🍋 Lemon
* 🍉 Watermelon
* 🍇 Grape
* 🍊 Orange

---

## Tech Stack

* Next.js
* React
* TypeScript
* CSS

---

## Run Locally

```bash
npm install
npm run dev
```

접속 주소:

```text
http://localhost:3001
```

---

## Offline Usage

이 게임은 동아리 박람회 현장에서 인터넷 없이 사용할 수 있다.

행사 전 (인터넷 되는 곳에서):

```bash
npm install
npm run build
```

행사 당일:

```bash
npm start
```

브라우저:

```text
http://localhost:3001
```

외부 API, CDN, 웹폰트, 외부 이미지에 의존하지 않으므로 빌드 이후에는 인터넷 연결 없이 그대로 실행된다.

---

## Deployment

Vercel을 통해 웹으로도 배포 가능한 프로젝트다.
