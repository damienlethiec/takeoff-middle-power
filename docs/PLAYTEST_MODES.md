# Playtest modes

Start a fresh game after changing the query. Saved games and same-start replays keep their original experimental settings.

- Default games update the recommendation after each selection and removal. Projections assume selected cards work. Only confirmation spends Influence.
- `?playtest` shows the local JSON download at the ending. No upload.
- `?investments` shifts part of two cohesion gains to the next round. Flexicurity gives 6 now and 4 later. Cyber shield gives 2 now and 1 later. Protection is immediate. If there is no next round the remaining benefit is lost. No income or victory threshold changes.
- `?compute` independently enables the optional computing request.

## Replication

Run `npm ci`, then `node_modules/.bin/vite-node scripts/compare.ts 500 dynamic`. Repeat with advised, thoughtful and saver. Each line is a game, alternating standard and investment modes for each seed. The original advised strategy stops at one recommendation. Dynamic keeps following recommendations until none remain. Simulated decisions are not human playtest results.
