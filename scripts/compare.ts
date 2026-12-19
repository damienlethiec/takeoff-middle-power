import { STRATEGIES, dynamic, playGame } from './strategies';
import { ENDING_BY_ID } from '../src/data/endings';
const n = Number(process.argv[2] ?? 100);
for (const st of [...STRATEGIES, dynamic]) {
  if (process.argv[3] && process.argv[3] !== st.name) continue;
  for (let seed=1;seed<=n;seed++) for (const pilot of [false,true]) {
    const s = playGame(seed,st,[],pilot).final;
    const cards = s.history.flatMap(r=>r.decisions.map(p=>p.id));
    console.log(JSON.stringify({name:st.name,seed,pilot,ending:s.ending,good:ENDING_BY_ID[s.ending!].good,inf:s.influence,cards}));
  }
}
