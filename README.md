# PulseBoard Markets

Et markedsdashboard til at overvåge aktier, krypto, guld og sølv i én samlet visning.

## Demo

<video src="./stock-dashboard/docs/demo.mp4" controls muted playsinline width="100%"></video>

[Download/åbn demo-video (`demo.mp4`)](./stock-dashboard/docs/demo.mp4)

## Hvad projektet kan

- Personlig watchlist med `Follow`/`Unfollow`
- Søgning på symbol, navn og asset-type
- 30-dages prishistorik
- Top gainers/losers
- Dividend yield leaderboard
- Indbygget AI-chat til hurtig status

## Tech Stack + API

- `React` + `Vite`
- `Tailwind CSS`
- `Recharts`
- `Alpha Vantage API`

## Kør lokalt

```bash
npm install
npm run dev
```

## Projektstruktur (og hvorfor)

Koden ligger i `stock-dashboard/` og er delt op, så det er nemt at finde rundt og ændre ting uden at ødelægge resten:

- `stock-dashboard/src/components/`
UI-delene (kort, grafer, chat, søgning).  
Hvorfor: Hver visning har sit eget ansvar, så `App.jsx` ikke bliver en kæmpe fil.

- `stock-dashboard/src/hooks/`
Appens state og dataflow (`useMarketData`).  
Hvorfor: Al logik for watchlist, refresh og valgt asset er samlet ét sted.

- `stock-dashboard/src/services/`
API-kald til Alpha Vantage.  
Hvorfor: Vi holder netværkskode adskilt fra UI, så det er lettere at teste og udskifte API senere.

- `stock-dashboard/src/utils/`
Små hjælpefunktioner (formattering, søgning, mock-data, chat-svar).  
Hvorfor: Genbrugbar logik bliver ikke kopieret rundt i komponenter.

- `stock-dashboard/src/constants/`
Konfiguration og default-data (assets, refresh-interval osv.).  
Hvorfor: Faste værdier ligger ét sted og er nemme at justere.

- `stock-dashboard/docs/demo.mp4`
Projektvideoen.  
Hvorfor: Demo ligger i repoet, så README kan vise den direkte.

## Kildemappe

Koden ligger i `stock-dashboard/`.
