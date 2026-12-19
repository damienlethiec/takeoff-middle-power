# Polish language review (pl.json)

Reviewed 27–28 Oct 2026 against the polished English (`src/i18n/en.json`, see `docs/LANGUAGE_REVIEW.md`). All 2,074
keys were read family by family: endings, epilogues and letters; requests; cards; headlines, voices and social events;
threats, Breaking news, milestones and leaks; interface, help, tips and intro; the engine's templates. About 360
strings were rewritten (commits titled "Polish review: …"), plus one typography pass. Meanings, numbers and
placeholders are unchanged; `npm run i18n:check -- pl` passes with no length warning outside the glossary's word lists.

For Marcin: the fastest review is to read the strings in the game with `?lang=pl`, or `git log -p --grep "Polish review"
-- src/i18n/pl.json`. Anything below marked *to confirm* is a choice I would like a native check on.

## Terms (use them, and only them)

| English | Polish | Notes |
|---|---|---|
| AI progress (gauge) | **Postęp AI** | |
| takeoff, AI takes off | **przełom**, „następuje przełom” | never „punkt krytyczny” (was left in `engine.eta.few/many`, fixed) |
| AI safety (gauge) | **Bezpieczeństwo AI** | the gauge label carries soft hyphens (Bez·pie·czeń·stwo) so it breaks cleanly on phones |
| verified / labs claim | **zweryfikowane** / **laboratoria deklarują**, **deklaracje laboratoriów** | |
| real safety (hidden) | **realne bezpieczeństwo … (ukryte)** | „prawdziwe Bezpieczeństwo AI” only for the audit's true value |
| US–China cooperation | **Współpraca USA–Chiny**; zones **Pauza / Wyścig / Rozłam** | zones capitalised |
| Social cohesion | **Spójność społeczna**; „Europa trzyma się razem” | |
| Influence | **Wpływ** (capitalised), „pkt Wpływu” where a number needs a noun | |
| Europe's AI: Open / Dependent | **AI Europy: Otwarta / Zależna** | |
| plateau (CFG) | **zastój** | |
| the AI Office | **Urząd ds. AI** | |
| cut Europe off | **odciąć Europę**, „groźba odcięcia Europy” | |
| round / half-year | **runda**, **półrocze**; dates „1. półr. 2027” | |
| emergency triage | **ustalać kolejność przyjęć na SOR-ze** | „segregacja pacjentów” sounded like sorting rubbish |
| post-editor | **postedytor**, **postedycja** | |
| "AI" | **AI**, never „SI”; feminine („ta AI”), plural „te AI” | |

## Register

- The player is **„ty”** everywhere, and never gendered: no past-tense 2nd-person forms (-łeś/-łaś). Where English
  says "you did", Polish uses an impersonal or a noun („Dzięki za całą twoją robotę tam na górze”, „Wszystkie
  przecieki przeczytane”). Characters speaking to Europe as a whole use „wy” („Wasze przepisy…”, „którego
  ochroniliście”), to the player alone „ty”; each line keeps one or the other.
- Answer labels are **2nd-person imperatives** like the English („Poprzyj raport”, „Nie ustępuj”) or short nouns /
  statements („Neutralność”, „Nie stać nas”); the 1st-person plural imperatives („Pracujmy razem”, „Damy
  inspektorów”) were removed so the two buttons of a request read as a pair.
- Friends: the mother always opens **„Moje kochanie,”** and signs „Całuję, Mama”; Léa writes „Hej, to ja, Léa”
  and signs „L.”; Malik „Tu Malik” and „M.”. Wei is „mój (dawny) kolega z zespołu, z Chengdu” in every text that
  may be read alone; Hugo declines (Hugona). "Back home" for Malik is „u nas” / „w Europie”, not „w domu”.
- Headlines: terse, present tense; fiction starts „W tej historii”, scenario lines „W AI 2027” / „W scenariuszu CFG”.
  Company-made AI is „AI OpenBrain” in headlines (genitive), „asystenci AI od OpenBrain” only in speech.
- Templates (`engine.*`): a name the game inserts sits after a colon in the nominative („Ochroni nas karta:
  {card}.”, „Zagrożenie: {threat}.”); world names go into genitive nouns (`engine.worldNoun.*`, „w warunkach
  wyścigu”).

## Typography

- Quotes „…” (closing ” U+201D); no straight quotes.
- Thousands with a no-break space: 931 690 euro, 1 250 megawatów.
- **No-break space after one-letter words** (a, i, o, u, w, z and capitals) in every string, so none ends a line;
  the glossary's word lists got the same treatment so inline terms still match.
- Dash with spaces „ – ” in prose; en dash without spaces in ranges and pairs (30–59, USA–Chiny); minus sign −.
- Plurals: `.one / .few / .many` filled for every counted string; `.other` (fractions only) left as it was.

## The ten most significant fixes

1. `request.os_exemption.left.reaction` — „Wtedy tylko **giganci będzie** stać na budowę AI” → „Wtedy tylko
   **gigantów będzie** stać…” (*Then only giants can afford to build AI here*: ungrammatical case).
2. `letter.r8_interpreter` — „Dziękuję za wszystko, co tam na górze **zrobiłeś**” → „Dzięki za całą twoją robotę
   tam na górze” (*Thank you for whatever you did up there*: assumed a male player).
3. `ending.silicon_blackmail.story` — „Gdy Europa odmówiła…, **wyłączyły je**. … Europa zachowała swoje **prawa**” →
   „…, **firmy ją odcięły**. … Europa zachowała swoje **prawo**” (*they cut it off … kept its laws*: "je" pointed at
   the wrong noun, and „prawa” read as *rights*).
4. `engine.eta.few/many` — „**Punkt krytyczny** za ~{n} rundy” → „**Przełom** za ~{n} rundy” (*Takeoff in ~n
   rounds*: old term in two plural forms only).
5. `ending.cognitive_revolution.story` — present tense mixed into a past story, „ponad czyjekolwiek zrozumienie” →
   „W kilka lat gospodarka urosła tak, że nikt już jej nie rozumiał” (*the economy grew beyond anyone's
   understanding*).
6. `ending.agent_economy.story` — „To wolniejszy sposób rządzenia kontynentem, ale wciąż europejski” → „Kontynentem
   rządzi się wolniej, ale wciąż rządzi nim Europa” (*a slower way to run a continent, and it is still Europe's*).
7. `request.mum_triage_pilot.*`, `letter.mum2_chest`, `voice.v_nurse` — „AI do **segregacji** pacjentów” → „AI,
   która ustala, kogo na **SOR-ze** przyjąć najpierw” (*AI that sorts emergency patients*).
8. `epilogue.gaveIn.malik` — „W domu wciąż nic nie ma” → „U nas w Europie wciąż nic dla mnie nie ma” (*There's still
   nothing back home*: read as *the house is empty*).
9. `voice.v_open_keep` — „Tym razem Bruksela **nie mrugnęła**” → „Tym razem Bruksela **się nie ugięła**”
   (*Brussels didn't blink*: calque).
10. `card.weight_security.proposal` / `ups.0` — „kradzież zostałaby **skrócona**” → „kradzież zostałaby **szybciej
    przerwana**, ale nie powstrzymana”; chip „Kradzież AI: częściowo **ograniczona**” (*a theft would be cut
    short, not stopped*).

Also worth a look: `ending.loss_of_control.title` („Ludzie tracą kontrolę nad AI”), `letter.r4_novel` („Tu trzeba
ludzkiej ręki”), `us_security_pact.right.reaction` („Witamy w gronie wtajemniczonych”, was „w środku namiotu”),
`engine.fiveEyes.cause` („Londyn ulega pokusie oferty Waszyngtonu”, the old word order read backwards).

## To confirm (native check)

- `epilogue.hot_war.lea` keeps „Wiem, że się starasz” (present) for *I know you tried*: the past tense would gender
  the player.
- `ending.silicon_blackmail.title` „Europa zakładniczką Big Techu”: „Big Tech” is common in the Polish press; the
  long form is „…wielkich firm technologicznych”.
- `card.coalition.levels.*` „Wchodzą Brytania i Norwegia” (short for the card face; elsewhere „Wielka Brytania”).
- `threat.stage.3` „Tuż-tuż” (colloquial) for *Imminent*.
- Li Wen („Delegat Chin”) and Sam Okafor („Dziennikarz śledczy”) are masculine; their lines avoid gendered forms,
  so only the role would change if the team decides otherwise.

## Second review (Dec 2026)

The owner found some sentences hard to understand, so every Polish string was read again: first as a player, in a
dump of two whole seeded games (seeds 3 and 9, every visible text, accessible name and screen-reader announcement),
then key by key against the English (all 2,078 keys), then the games were replayed and read once more without the
English. 92 strings changed, in seven commits titled "Polish second review: …" (endings and letters; requests;
cards; news; threats and Breaking news; interface; engine templates; plus a final typography pass). Most of the
first review's choices held up; what changed is mostly what only shows in context: sentences the game assembles,
a word that means two things, a filler that breaks the grammar.

For Marcin: `git log -p --grep "Polish second review" -- src/i18n/pl.json` shows every change. The table below
lists the 15 most significant ones with an English gloss; the "To confirm" list at the end is where a native
opinion matters most.

### Terms (final)

The first review's table stands, with these changes and additions:

| English | Polish | Notes |
|---|---|---|
| takeoff in ~n rounds (gauge chip) | **do przełomu: ~1 runda / ~2 rundy / ~1–2 rundy** | „przełom za ~1 runda” was the wrong case; the range is always ≤ 4, so „rundy” is right |
| an exemption (OpenBrain's internal model) | **wyjątek**, „Cofnij wyjątek” | „zwolnienie” also means a layoff, and the game is full of layoffs |
| export controls (answer labels) | **kontrole eksportu** | „Dołącz do kontroli” read as joining inspections |
| a coalition level (also used as a card name) | **Sojusz z Brytanią i Norwegią / z Kanadą / z Japonią i Koreą Płd.** | „Wchodzi Kanada” did not work after „Zbliży ich karta:” |
| the ASML card | **Maszyny ASML jako karta przetargowa** | |
| a game shortcut (the audit) | **ułatwienie w grze** | „skrót” also means an abbreviation |
| CFG's worlds in Learn more / news lines | **W scenariuszu CFG o zastoju AI / o wyścigu zbrojeń / o dyplomacji / o gospodarce agentów / o niestabilnej pauzie** | „W zastoju z CFG” read as *in the plateau with CFG* |
| job-loss items in the feed | **Rynek pracy** (kind label), „fala zwolnień” (map count) | „Praca · Rotterdam” read as *Work* |
| grids | **sieci energetyczne** | „sieci” alone reads as networks |
| Silicon blackmail (ending title) | **Szantaż Big Techu** | the game lowers a title's first letter mid-sentence, which turned „Europa” into „europa” |
| a threat struck / never struck (end screen) | **doszło do tego / nie doszło do tego** | „Kradzież AI: uderzyło” did not agree with feminine names |

### Register and typography

Unchanged from the first review: „ty” for the player, never gendered (no -łeś/-łaś); „wy” when a character speaks
to Europe, and each line now keeps one or the other (the AI's and OpenBrain's lines mixed them); answer labels are
2nd-person imperatives or short nouns, and the two answers of a request read as a pair. „ ” quotes, no-break space
after one-letter words (also before „r.” after a year: 2025 r.), 931 690 € written as „931 690 euro” with a no-break
space, en dash without spaces in ranges, minus sign −. Six strings that had lost their no-break spaces got them back.

### The 15 most significant fixes

1. `ui.gauge.tippingIn` + `ui.gauge.eta*` — „przełom za ~1 runda” / „przełom za rundy: ~1–2” → „do przełomu: ~1 runda” /
   „do przełomu: ~1–2 rundy” (*takeoff in ~1 round*; wrong case, and the range read backwards). `engine.eta.range`
   likewise → „Przełom za ~1–2 rundy”.
2. `request.rs_internal_warned.*` — „zwolnienie, które potwierdziliście … Cofnij zwolnienie” → „wyjątek … Cofnij
   wyjątek” (*the exemption you confirmed … Withdraw the exemption*; „zwolnienie” = layoff).
3. `ending.silicon_blackmail.title` — „Europa zakładniczką Big Techu” → „Szantaż Big Techu”; the Why line showed
   „…: europa zakładniczką Big Techu.” (*a Europe held hostage by Big Tech*).
4. `engine.feed.letterMother` — „List od mamy, emerytowana pielęgniarka z Lyonu” (genitive then nominative) → „List:
   twoja mama, emerytowana pielęgniarka z Lyonu” (*Letter from your mother, a retired nurse in Lyon*), as Léa's.
5. `ui.map.letterFrom` — „1 list, nadawca: Léa, twoja przyjaciółka z Lyonu, 1 skandal” → „1 list (nadawca: Léa,
   twoja przyjaciółka z Lyonu), 1 skandal” (*1 letter from Léa, your friend in Lyon, 1 scandal*: the sender melted
   into the list).
6. `ui.end.struck*` / `neverStruck*` — „Kradzież AI: uderzyło, ale Europa była gotowa” → „Kradzież AI: doszło do
   tego, ale Europa była gotowa” (*AI theft: struck, and you were ready*).
7. 15 `social.*.why` lines — „W zastoju z CFG …” → „W scenariuszu CFG o zastoju AI …” (*In CFG's plateau …*).
8. `engine.heading.stallsOpen`, `ui.worlds.endWellOpen` — „Dobre zakończenie wymaga: …, Otwartej AI Europy (ty:
   Zależna)” → „…, AI Europy: Otwarta (ty: Zależna)” (*To end well: …, Europe's AI Open (you: Dependent)*).
9. `card.coalition.levels.*` — „Wchodzi Kanada” → „Sojusz z Kanadą” (*Canada joins*), so that „Zbliży ich karta:
   Sojusz z Kanadą” and „Wybrano: Sojusz z Kanadą” read as card names.
10. `jobShock.job_shock_1.why` — „tańsi agenci AI jako pierwsze pogrążają w chaosie prace młodszych programistów” →
    „tańsi agenci AI najpierw wywracają do góry nogami rynek pracy młodszych programistów” (*cheaper AI agents throw
    junior software jobs into turmoil first*; agreement error).
11. `social.se_pause_smuggling.headline` — „Mimo pauzy na statku towarowym w Gdańsku znaleziono…” (read as *despite
    the pause on a cargo ship*) → „Na statku towarowym w Gdańsku znaleziono ukryte chipy AI, choć obowiązuje pauza.”
12. `request.jn_memo.right.label` — „Potwierdź, że ją znamy” (*ją* pointed at nothing in the text, which ends on „to
    ostrzeżenie”) → „Potwierdź ostrzeżenie” (*Say we've seen it*).
13. `engine.threat.grows` — „Minus: Rośnie: Kradzież AI” → „Minus: Rośnie zagrożenie: Kradzież AI” (*AI theft grows*).
14. `threat.blackmail.marker` — „−10, jeśli bez przygotowania nie ustąpisz” (double negative) → „−10 za opór bez
    przygotowania” (*−10 if you hold firm unprepared*).
15. `request.ai_autonomy.text`, `request.ai_draft_laws.text`, `request.mk_paris_office.text` — one form of address
    per line („Twoi inspektorzy … wasz kryzys” → „Twoi inspektorzy … kryzys energetyczny Europy”).

Also: `gauge.aiPower.help` and `intro.0.after` — „świat, który powstał dzięki tobie” (*thanks to you*, praise) →
„świat, do którego doprowadziły twoje decyzje” (*the world you built*); `leak.leak_sycophant.advice.honest` „Nie
wypuszczaj inspektorów z laboratoriów” (sounded like detaining them) → „Niech inspektorzy zostaną w laboratoriach”;
`letter.r1_mistake` „Gratulacje nowej pracy … Tylko moment dziwny” → „Gratuluję nowej pracy … Tylko dziwnie się
złożyło”.

### Needs code or English changes

These cannot be fixed in `pl.json`; most show in English too.

1. **Missing full stop after the takeoff estimate** in the AI progress gauge's description: „…i gra się kończy.
   Przełom za ~1 rundę Wzrost o 6 w tej rundzie.” (EN: „Takeoff in ~1 round Up 6 this round.”). The `engine.eta.*`
   text is joined to the next sentence without punctuation.
2. **Basis references are English and not in the catalog**: „Na podstawie: aiOffice: the AI Office’s evaluation
   powers (with AI 2027, …)”, „Ta prośba nawiązuje do AI 2027: AI 2027, "Late 2026: AI Takes Some Jobs".” — a raw
   source key (`aiOffice`, `aisiO1`) and straight quotes reach the player. Either mark them „(po angielsku)” or show
   only the section title. *Done (Dec 2026)*: they stay English, now followed by „(po angielsku)”, also in the provenance tag's tooltip; the
   source key and straight quotes were already gone (`basisRef`).
3. **A character's role is capitalised mid-sentence**: `ui.request.sayArrives` „Léa, Twoja przyjaciółka z Lyonu,
   tłumaczka, ma prośbę” (EN „Léa, Your friend in Lyon, …”). The role needs lowering in that announcement.
4. **Lower-case causes at the start of a line** in "What changed": „Spójność społeczna 66 → 64 protesty przeciw AI
   w Waszyngtonie …” (EN „anti-AI protests in Washington …”): `milestone.*.cause` start lower-case for use after a
   colon, but are also shown alone.
5. **Soft hyphens of the AI safety gauge label leak into sentences**: the label `gauge.confidence.label`
   („Bez­pie­czeń­stwo AI”, hyphenated so it breaks on phones) is reused in announcements and the heading line (33
   times in two games). Invisible on screen, but the code could strip U+00AD when the label is used in prose.
6. **Double space** before „Gdyby przełom nastąpił teraz” / „Jeśli AI utknie” in the selection announcement (EN too).
7. **Advisor vs. zone**: in seed 3, round 5 (US–China cooperation 60, zone Pause), the chief of staff says
   „Waszyngton i Pekin zrywają ze sobą” (EN „Washington and Beijing are breaking apart”). Worth checking whether
   `engine.advisor.rupture` should fire there.
8. **Level names used as card names** in the advisor's line: EN „Canada joins would pull them back.” reads oddly;
   Polish works around it with „Sojusz z Kanadą”, English may want „Bring in Canada” or the card's own name.
9. **Round counts in prose without plural keys**: `engine.note.audit`, `engine.note.influenceRounds`,
   `engine.note.flexicurity`, `ui.fx.influenceRounds`, `ui.fx.reveal` say „przez następne {rounds} rundy”, right for 2–4
   (today's tuning: 2). If a duration ever reaches 5, these need `.one/.few/.many` keys.
10. **„Plus: … Minus: Później: Spójność społeczna −2”**: two labels in a row in the answer announcement (EN „Minus:
    Later: Social cohesion −2”).

### To confirm (native check)

- `epilogue.hot_war.lea` still says „Wiem, że się starasz” (*I know you're trying*): the past tense would gender the
  player; „Wiem, że to nie twoja wina” is the alternative.
- `request.cn_theft_denial.right.label` „Neutralność” and `request.pt_joint_tests.left.label` „Własne testy” are
  nouns facing an imperative („Poprzyj oskarżenie”, „Dołącz do wspólnych testów”); the imperatives („Zachowaj
  neutralność”) run over the length limit.
- `threat.stage.3` stays „Tuż-tuż” (*Imminent*); „Zaraz uderzy” is clearer but longer.
- `ui.request.tagSafety` stays „Realne bezpieczeństwo” for *Real safety work* (a short tag); „Praca nad
  bezpieczeństwem” loses *real*.

## After the Polish playtest (Dec 2026)

Thirteen Polish players (17 Nov 2026) found some interface wording unclear. Changes:

| Where | Before | After |
|---|---|---|
| decisions' heading, hint, announcement (`ui.decide.title`, `.hint`, `.sayOpenGrid`) | „Zagraj karty”, „Zagraj tyle kart…” | **„Wybierz decyzje”**, „Wybierz tyle decyzji, na ile pozwala Wpływ” |
| the decisions' buttons and stamps (`ui.decide.confirm.*`, `.none`, `.played`, `engine.blocked.played`, `ui.end.noCards`, `ui.app.held`, intro, Help) | „Zatwierdź 2 karty”, „Nie zagrywaj kart”, „Zagrana” | „Zatwierdź 2 decyzje”, **„Pomiń decyzje”**, „Zatwierdzona”; the cards themselves stay „karta” („Kliknij kartę”, „Szczegóły”) |
| a floor under a gauge (`ui.gauge.capFloor`) | „Minimum 45: nigdy poniżej” | **„Utrzymaj co najmniej 45 pkt”** (it counts at the end, not at every moment) |
| the cooperation zones (gauge help, tip, the gauge's caption) | „Pauza 60+, Wyścig 30–59, Rozłam poniżej 30”; caption „60+” | **„Pauza: od 60 pkt, Wyścig: 30–59 pkt, Rozłam: poniżej 30 pkt”**; caption „od 60 pkt” |
| the locked cards' line (`ui.decide.later`) | „Jeszcze niedostępne (n)” (read as every future card) | **„Niedostępne w tej rundzie (n)”** |
| Influence (tip, Help, the Influence dialog, the income reason) | „powyżej 4 niewykorzystany Wpływ słabnie” (read as the savings shrinking) | three steps, **Zdobywanie / Wydawanie / Odkładanie**: „gdy odłożysz ponad 4, w następnej rundzie dostaniesz 1 mniej”; reason „Odłożono ponad 4 −1” |
| basis references (Details, Breaking news, requests' Learn more, the ending, the provenance tooltip) | English with no mark | English, followed by „(po angielsku)” |

Use „pkt” with a no-break space after a gauge's number where a bare number would be unclear („od 60 pkt”).
