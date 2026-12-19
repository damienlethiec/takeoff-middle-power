# Spanish review (es)

Native-level review of `src/i18n/es.json` against the reviewed English (`src/i18n/en.json`), 27 Oct 2026. Every
string was read, family by family: endings, epilogues and letters; requests; policy cards; headlines, voices and
social events; threats, Breaking news, milestones and leaks; interface, help, tips and glossary; the engine's
templates. About 430 strings changed. Meanings, facts, numbers and placeholders are unchanged (`npm run i18n:check --
es`: 0 errors). Commits are titled "Spanish review: …".

The target is neutral European Spanish that reads naturally in Latin America: written as a Spanish game writer
would write it, not translated.

## Register

- **tú** to the player everywhere (interface, tips, cards, characters); the friends also use **vosotros** when they
  speak to "you lot" in Brussels. Li Wen says "quedaos con vuestras fábricas" to Europe as a whole.
- **No gender for the player.** No adjective or noun agrees with the player: Léa opens "¡Hola, cuánto tiempo!"
  (not "querido amigo"), Li Wen no longer says "amigo mío", the critics accuse you "de blandura" (not "blando"),
  threats show "con protección / sin protección" and "a salvo" (not "preparado").
- **Léa**: oral, warm, concrete ("qué nivel", "meter la pata", "Cansada, nada más"); signs "L.".
- **Your mother**: "Cariño," … "Un beso, mamá"; a nurse's words (historia clínica, planta, triaje, turnos, boli rojo).
- **Malik**: "¡Soy Malik!" while enthusiastic, shorter as the race closes in; signs "M.". "Back home" is "en Europa",
  never "en casa" (which reads as his flat).
- **Pan-Hispanic** words where Spain-only slang diverges: detectar/descubrir/sorprender (not pillar), regañar (not
  echar la bronca), simpáticos (not monos), habladurías (not cotilleo), "Por fin, a la luz del día" (not "luz y
  taquígrafos").
- Headlines terse, present tense; voices oral, with one concrete detail.

## Terms

| Concept | Spanish |
|---|---|
| AI progress / takeoff | Progreso de la IA / el despegue, la IA despega. "At takeoff" in the endings: "Cuando la IA despegó, …" |
| AI safety, verified, claimed | Seguridad de la IA; lo verificado / la parte verificada; lo que dicen los laboratorios (not "declarado") |
| US–China cooperation, zones | Cooperación EE. UU.–China; Pausa, Carrera, Ruptura. "Broke apart": rompieron relaciones; "raced": se lanzaron a la carrera |
| Social cohesion, Influence | Cohesión social, Influencia |
| Europe's AI | IA de Europa: Abierta / Dependiente |
| Plateau worlds | Estancamiento, grandes laboratorios / modelos abiertos (on the heading line: "un Estancamiento con …") |
| Cut Europe off | dejar a Europa sin servicio (everywhere: endings, epilogues, threat, chips) |
| AI Office | la Oficina de IA |
| Chip-making machines (ASML) | máquinas de chips / máquinas para fabricar chips (not "herramientas de chips") |
| Data / computer centres | centros de datos; centros de computación (not "de cálculo"); potencia de cálculo |
| AI remote worker | teletrabajador de IA |
| Theft "cut short" | interrumpir el robo (it is interrupted, part gets out), not "cortar a tiempo" |
| Retraining | formación, reciclaje profesional; card: "Ayudar a los trabajadores a reciclarse" |
| Goodwill | capital político, crédito diplomático, apoyos (not the calque "buena voluntad") |
| Redacted leak | filtración tachada (not "censurada") |
| Odds | Probable, Incierto, Difícil |
| Bars to reach | el listón (not "la exigencia") |

## Typography

- Quotes « », nested “ ”. The full stop goes after the closing guillemet, also after ? or !: «¡Frenad!».
- Numbers: 931.690 €, 3.000, 1.250 megavatios, 37,4 millones, "20 %". Large sums keep "mil millones" so the numbers
  match the English for the check.
- Dates: 1.er sem. 2027, 2.º sem. 2027. Ranges in prose: "de 22 a 25 años"; the en dash stays in gauge zones
  (30–59) and the minus sign in numbers (−3).
- EE. UU. with its space; la India; el Reino Unido (with the article in prose).

## Ten significant fixes

| Key | Before → after | English |
|---|---|---|
| `threat.opaque.ifUnprepared` | "crece **a la mitad**" (wrong: shrinks by half) → "aumenta **un cincuenta por ciento**" | grows by half |
| `ending.cognitive_revolution.story` | present tense in a past story ("la economía crece… elige") → "creció… decidió, unida, frenar y pararse a pensar" | grew… chose |
| `epilogue.hot_war.lea` | "La guerra está en la otra punta del mundo, y en mi cocina" → "…, y también en mi cocina: el pan cuesta el doble…" | half a world away, and in my kitchen |
| `epilogue.silicon_blackmail.mother` | "la planificación del hospital se quedó a oscuras" (calque) → "el sistema de turnos del hospital se cayó" | the scheduling went dark |
| `ending.silicon_blackmail.story` | "lo apagaron todo" → "la dejaron sin servicio" (the game's term) | they cut it off |
| `card.talks.text` | "te llaman **blando** con los rivales" (assumes a man) → "hay quien te acusa **de blandura**" | some call you soft on rivals |
| `request.ai_draft_laws.text` | "más rápido y más justas que tus juristas" (agreement) → "más rápidas y más justas que las de tus juristas" | faster and fairer than your lawyers |
| `letter.mum1_diabetic` | "Se le olvidó con mucha seguridad y muy limpio." → "Lo olvidó con toda limpieza y aplomo." | Neatly, confidently forgot. |
| `ui.heading.early` | "Primero, vigila Progreso de la IA y Seguridad de la IA" (no articles possible) → "Primero, vigila estos indicadores: {a} y {b}" | First, watch {a} and {b} |
| `event.theft.*`, `threat.theft.*` | "Cortado a tiempo el robo" → "Interrumpen el robo… una parte del modelo se escapa" | theft cut short |

Other recurring fixes: "Pagan otros presupuestos" → "Sale de otras partidas"; "En 80" → "Al llegar a 80"; "juega todas
las cartas que…" (sounds compulsory) → "juega tantas cartas como te permita tu Influencia"; answer labels shortened
back where a rewrite had made them long (≤ 27 characters).

## Visual check

`SHOTS_QUERY=lang=es node scripts/shots.mjs` on the production build, 1280×800 and 390×844: no overflow or cut text on
the landing, main screen, decisions, a request, Breaking news, the worlds and the ending. "Cooperación EE. UU.–China"
wraps after the dash on narrow gauges, as the English does.

## Second review (Dec 2026)

The owner found the translations below the English: some sentences were hard to understand. This pass read the
whole game as a player first (two seeded games, seeds 3 and 9, dumped by `scripts/i18n-corpus.mjs`, every visible
line, accessible name and announcement), then every one of the 2,078 keys against the English, then the rebuilt
corpus again without the English. 103 strings changed. Most of the file was already sound; the problems were
concentrated where the game assembles sentences from parts (gauges, heading line, advisor, announcements) and in a
few words that mean something else in Spanish. Commits are titled "Spanish second review: …".

### Terms (final)

The first review's table stands; these entries were added or changed.

| Concept | Spanish |
|---|---|
| AI safety, verified / claimed (captions) | **Verificado: 40 · laboratorios: 56**; in sentences "verificado: 47; los laboratorios decían 60", "(tú: verificado 50, según los laboratorios 56)". Never "40 verificado" (no agreement possible) |
| Hidden real safety (chips) | **Seguridad real: sube (no se muestra)**; on the gauge line "Seguridad real de la IA: sube (no se muestra)". Not "al alza (no visible)" |
| Threat marker "−15 if unprepared" | "−15 **si no hay protección**" (status words stay "con protección / sin protección") |
| Threat names in sentences | the advisor says **Peligro** inminente / en aumento / en el horizonte: {threat}, since one threat is itself "Amenaza de dejar a Europa sin servicio" |
| Cards you hold | **entre tus cartas** (not "en tu mano", which means "up to you") |
| Better / worse after a change | "Baja 4 esta ronda: **peor**." / "Sube 2 esta ronda: **mejor**." (not "a peor") |
| Grids | **redes eléctricas** (never "redes" alone: networks, social media) |
| Chip-making tools (ASML) | **máquinas para fabricar chips / máquinas de chips**; the Veldhoven voice is "un trabajador de las máquinas de chips" ("fabricante de herramientas" is a maker of hand tools) |
| Coalition partners | **potencias medias** (as in Hana Sato's role), "Se suman el Reino Unido y Noruega / Canadá / Japón y Corea del Sur" |
| Character roles | noun phrases that read after a colon: "Representante de China en Ginebra" (no gender for Li Wen), "Portavoz de Japón y de las potencias medias" |
| Takeoff threshold vs time | "despegue **en el 80**" (the level) kept apart from "despegue en ~2 rondas" (the time) |
| Friends' epilogues heading | **Tu gente, 2031** (was "En casa", which reads as Malik's flat) |
| Malik's "home" | **Europa** in every text ("Por eso me fui de Europa", "por fin podría volver a Europa") |

### Register

Unchanged: tú to the player everywhere, no gender assumed for the player, vosotros when the friends or Li Wen address
"you lot" in Brussels, pan-Hispanic vocabulary. Léa's own mother is "mi madre" (only the player's mother is "mamá").

### Typography

Unchanged: « » (nested “ ”), the full stop after the closing guillemet, 931.690 €, 3.000, "20 %", EE. UU., 1.er sem. /
2.º sem., en dash in zones, minus sign in numbers. After a label's colon the filler keeps its capital
("Coste: Los socios…", "Dentro de 12 meses: Se recortan…"), as RAE allows for labels.

### The 15 most significant fixes

| Key | Before → after | English |
|---|---|---|
| `intro.0.stakes.2` (shared with the odds reason) | "Probable: Europa siga unida." → "Probable: Europa se mantiene unida." (the landing now reads "…para que, cuando ocurra, se cumpla esto:") | Likely to work: Europe holds together |
| `ui.gauge.capSafety`, `ui.gauge.descSafety` | "40 verificado; los laboratorios dicen 56" → "Verificado: 40; los laboratorios dicen 56" | 40 verified; the labs claim 56 |
| `ui.heading.wouldBecome` | "insuficiente pasaría a en buen camino" → "ahora insuficiente, después en buen camino" | short would become on track |
| `engine.advisor.horizon` / `rising` / `imminent` | "Amenaza en aumento: Amenaza de dejar a Europa sin servicio" → "Peligro en aumento: Amenaza de dejar…" | Threat to cut Europe off is rising |
| `card.inspections.short` | "…evalúan los modelos de los laboratorios, luego dentro de ellos" (inside the models?) → "…y, más adelante, dentro de los propios laboratorios" | later inside the labs |
| `card.ai_office.short` | "Contratar evaluadores de primera para comprobar a los laboratorios" → "…para que la Oficina de IA compruebe lo que dicen los laboratorios" | so the AI Office can check the labs’ claims |
| `threat.*.marker` | "Robo de IA: −15 sin protección" (read as a label) → "Robo de IA: −15 si no hay protección" | −15 if unprepared |
| `ui.threats.notPrepared` | "Sin protección · protege: X y Y" → "Sin protección · lo que protege: X y Y" | Not prepared · protects: … |
| `ui.threat.inHand`, `engine.blocked.hand` | "en tu mano" → "entre tus cartas" | in your hand |
| `ui.gauge.downWorse` etc. | "Baja 4 esta ronda, a peor." → "Baja 4 esta ronda: peor." | Down 4 this round, worse. |
| `ui.app.upBy` | "Seguridad de la IA, parte verificada sube 2" → "Seguridad de la IA, parte verificada: sube 2" | AI safety, verified part up 2 |
| `ui.request.sayArrives` | "Léa, Tu amiga de Lyon, traductora, tiene una petición." → "Nueva petición: Léa. Tu amiga de Lyon, traductora." | Léa, your friend in Lyon, has a request. |
| `voice.v_toolmaker_*` | "Un fabricante de herramientas en Veldhoven" → "Un trabajador de las máquinas de chips en Veldhoven" | A toolmaker in Veldhoven |
| `letter.m1_demo`, `request.mk_paris_office.text` | "Por eso me fui de casa" → "Por eso me fui de Europa" | That’s why I left home |
| `card.oversight_mandate.short`, `card.cyber_shield.*` | "hospitales, tribunales y redes" → "…y redes eléctricas" | grids |

Also: "Mostrarlos" → "Mostrar" on map groups (masculine for any list), "Qué provocó" → "Lo que causó", "La IA podría
estancarse, y eso lleva a" → "…, lo que llevaría a", Léa's "yo, de la poesía y los tribunales" (court hearings, not
"los juicios"), the mother's "Lo olvidó así, muy pulcra y muy segura de sí misma", the committee's effect "Su voto:
Cooperación EE. UU.–China +10 en el despegue", "Peligro" in the ending's unprepared line, causes that open a feed line
capitalised.

### Needs code or English changes

1. **". ." in an announcement** (English too): selecting the independent audit says "Elegida: Auditoría independiente.
   . Tab para ir a Confirmar." (`ui.decide.saySelectedCard` followed by an empty list of moves). Corpus es, seed 3,
   decisions 10 and seed 9, decisions 6.
2. **Missing full stop** (English too): AI progress's description joins the takeoff estimate and the change: "Despegue
   en ~1–2 rondas Sube 1 esta ronda." (`engine.eta.*` then `ui.gauge.upRound`). The eta is also a chip, so the
   translation cannot add the stop.
3. **Double space** (English too): "Seguridad de la IA: más verificada (40 → 50).  Si la IA despegara ya: …" in the
   selection announcement.
4. **One English string, two roles**: "Protest" is both a button (verb, `engine.event.protest`: "Protestar") and a feed
   label (noun, `social.kind.protest`: "Protesta"); `tr()` resolves by English text, so the first key wins wherever the
   engine's string is translated without its key. "Europe holds together" is both a landing stake and an odds reason
   (solved here by making both indicative). Distinct English strings, or keyed lookups, would remove the risk.
5. **Roles inside sentences**: `{name}, {role}, has a request` inserts a capitalised role in mid-sentence ("Agent, La
   IA más avanzada…"); Spanish now says "Nueva petición: {name}. {role}." A lowercase variant of each role, or the
   template allowing it, would let the sentence read naturally.
6. **Threat names lowered only sometimes**: "Protege contra: pensamiento ilegible de la IA (en parte)" next to
   "Protege contra: Incidente de IA (una coalición…)" in the same summary (`engine.note.protects*`): the engine lowers
   the first letter of some names and not others.
7. **Causes in lowercase** (`milestone.*.cause`): the English lowercases them, but they open a line in the feed
   ("Cohesión social 66 → 64 Las protestas…") and the end screen; Spanish capitalises them. Worth the same in English.

### Checks

`npm run i18n:check -- es`: 0 errors (100 % translated). `npx vitest run tests/i18n.test.ts`, `npm run lint` and
`npm test` pass. The corpus was rebuilt (`CORPUS_PORT=5403 node scripts/i18n-corpus.mjs …/es es 3,9`) and read again
without the English.
