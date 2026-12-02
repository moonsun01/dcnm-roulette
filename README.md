# DC&M Lucky Slot

컴퓨터공학부 학술동아리 DC&M의 박람회용 슬롯 미니게임입니다. 화면에서 세 개의 릴을 돌리는 **Machine 모드**와, 현장 운영진이 직접 진행하는 **Human 모드**를 제공합니다.

## 게임 규칙

| 결과 | 조건 | 보상 | 확률 설정 |
| --- | --- | --- | --- |
| Jackpot | 컴퓨터 심볼 3개 | 간식 3개 | 2% |
| Win | 같은 과일 3개 | 간식 1개 | 18% |
| Bonus | 같은 심볼 2개 | 한 번 더 플레이 | 20% |
| Try Again | 그 외 | — | 60% |

심볼과 확률은 [slotConfig.ts](lib/slotConfig.ts), 결과 처리 로직은 [slotLogic.ts](lib/slotLogic.ts)에서 확인할 수 있습니다.

## 기술 및 실행

Next.js, React, TypeScript, CSS를 사용했습니다.

```bash
npm ci
npm run dev
```

[localhost:3001](http://localhost:3001)에 접속합니다. 인터넷 사용이 어려운 행사장에서는 연결이 가능한 곳에서 `npm ci`와 `npm run build`를 먼저 실행한 뒤, 행사 당일 `npm start`로 실행합니다. 게임 동작에 외부 API가 필요하지 않습니다.
