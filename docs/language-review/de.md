# German review (de)

Reviewed 27 Oct 2026 against the English reference (`docs/LANGUAGE_REVIEW.md`). Every one of the 2,074 strings of
`src/i18n/de.json` was read beside its English, family by family: endings, worlds, epilogues and the friends' letters;
requests; policy cards; headlines, voices and social events; threats, Breaking news, milestones and leaks; interface,
help, tips, intro and glossary; the engine's templates. About 460 strings were changed. The commits are titled
"German review: …". The game was then screenshotted in German (`SHOTS_QUERY=lang=de node scripts/shots.mjs`) at
1280×800 and 390×844: nothing is cut.

## Register

- **du** to the player everywhere (interface, cards, characters). Characters speaking for their country or firm use
  **ihr / euer** for Europe ("Eure KI-Regeln bremsen uns"). In-world speech that would really be formal stays formal
  (a Riga radio show asks its listeners "Trauen Sie …?").
- Imperatives in their full written form: *Fördere, Unterstütze, Dränge, Benenne* (not *Förder, Unterstütz*).
- Buttons and answer labels as infinitives or short noun phrases (*Offenlegung erzwingen, Ja zum Labor, Diskret regeln*).
- Headlines terse, often without article (*Kostenloses chinesisches KI-Modell führt Rangliste … an*); voices oral.
- Léa: warm and colloquial (*Hallo, altes Haus*, *Mir geht’s gut. Bin nur müde.*). Mum: *Mein Schatz … Alles Liebe,
  Mama*, practical, nurse's vocabulary (*Pflegeberichte, Station, Dienstpläne*). Malik: enthusiastic, then quiet;
  Wei is always *mein (alter) Teamkollege*.

## Terms (use them, and only them)

| English | German |
|---|---|
| AI progress | **KI-Fortschritt** |
| takeoff / AI takes off | **das Abheben** / **die KI hebt ab** ("Als die KI abhob, …"; "Wenn die KI jetzt abhöbe:") |
| AI safety; verified / claimed | **KI-Sicherheit**; **belegt** / **behauptet** ("42 belegt · Labore behaupten 55") |
| real safety | **echte Sicherheit** |
| US–China cooperation; Pause / Race / Rupture | **Kooperation USA–China**; **Pause / Wettrennen / Bruch** |
| Social cohesion | **Zusammenhalt** |
| Influence | **Einfluss** |
| Europe's AI: Open / Dependent | **Europas KI: Offen / Abhängig** |
| request | **Anliegen** (never *Anfrage*) |
| policy card | **Politik-Karte** |
| the AI Office | **Büro für Künstliche Intelligenz**, **KI-Büro** in short |
| cut Europe off | **Europa abschneiden** (system, threat name); **Europa den Hahn zudrehen** (story, letters, events) |
| deal (an agreement) | **Abkommen** (not *Deal*) |
| chip-making tools | **Chipmaschinen** |
| job shocks | **Jobschocks** |
| near miss (hospital) | **Beinahe-Zwischenfall** |
| AI safety research | **KI-Sicherheitsforschung** |
| goodwill / political capital | **Wohlwollen** / **politisches Kapital** |
| Breaking news | **Eilmeldung** |
| H1 2027 | **1. Hj. 2027** |
| keys | **Leertaste**, **Enter**, **Esc** |

AI 2027's endings keep their names: *das „Race“-Ende*, *das „Slowdown“-Ende*. CFG's scenario names stay in English.

## Typography

- Quotes „ “ ; dash – with spaces; minus − in numbers; arrows →.
- Numbers: *931.690 €*, *1.250 Megawatt*, *85 %*, *200 Mrd. €*, *15 Mio. £*.
- Compounds without needless hyphens (*Chipmaschinen, Cyberbehörden, Jobschocks*), hyphen after an abbreviation
  (*KI-Büro, US-Labore*).
- No comma before *oder* between two choices (*Mitziehen oder protestieren – …?*).

## Templates (`engine.*`)

Names of threats, cards and worlds go after a colon so that no article or ending has to agree with them:
*Wächst: {threat}*, *Schützt vor: {threat}*, *Das würde uns schützen: {card}*, *Akute Gefahr: {threat}*. The heading
line uses nominatives after its colon (*Wenn die KI jetzt abhöbe: ein Bruch*); *Falls die KI stagniert:* replaces a
lead that needed a dative.

## The ten most significant fixes

1. `epilogue.hot_war.lea` — *Der Krieg ist am anderen Ende der Welt und in meiner Küche: …* → *Der Krieg ist am
   anderen Ende der Welt – und in meiner Küche: Brot kostet das Doppelte, die Züge bleiben ohne Vorwarnung stehen …*
   (the turn now lands; trains "stop" mid-line, not at stations).
2. `epilogue.decentralised_mayhem.mother` — *Hacker haben wieder die Computer des Krankenhauses erpresst* ("hackers
   blackmailed the computers") → *Hacker haben die Computer des Krankenhauses wieder mit Erpressersoftware lahmgelegt*
   ("crippled them with ransomware").
3. `tip.request.text` — *Fragen kostet nichts* ("asking costs nothing", the wrong way round) → *Gefragt zu werden
   kostet nichts* ("being asked costs nothing").
4. `ending.agent_economy.story` — *hielten die großen Firmen ehrlich* (calque of "kept them honest") → *hielten die
   großen Firmen in Schach*; *und es ist immer noch Europas Art* → *aber Europa bestimmt noch selbst* ("still Europe's").
5. `ending.cognitive_revolution.story` (and the other "At takeoff" endings) — *Beim Abheben … wächst … behalten*
   (present tense in a past story) → *Als die KI abhob, … wuchs … behielten* (consistent past).
6. `request.us_security_pact.right.reaction` — *Willkommen im Zelt* ("welcome to the tent", meaningless in German) →
   *Willkommen im inneren Kreis* ("welcome to the inner circle").
7. `request.jn_whistleblowers.right.why` — *Washington sieht Europa seine Whistleblower schützen* ("its" read as
   Europe's) → *Washington sieht Europa US-Whistleblower decken* ("cover for US whistleblowers").
8. `request.os_gigafactory.text` — *die großen Firmen mit tiefen Taschen* (calque of "deep pockets") → *die
   finanzstarken Großkonzerne*.
9. `card.*.text` — *Förder offene Modelle*, *Unterstütz das dänische Modell*, *Dräng auf …* (clipped imperatives) →
   *Fördere*, *Unterstütze*, *Dränge*; *Knüpf ihren Verkauf an einen Deal* → *… an Bedingungen*.
10. `voice.v_toolmaker_comply` — *Washington hat gepfiffen* ("Washington whistled") → *Washington pfeift, wir
    springen* ("Washington said jump").

Also: *Ex-Krankenschwester* (sounded as if she quit) → *Krankenschwester im Ruhestand*; *Im Inneren* (card family "At
home") → *Innenpolitik*; *marschieren* for protest marches → *demonstrieren / gehen auf die Straße*; *Bremsen-Ende /
Rennen-Ende* → the scenario's own names; the glossary's *abhöbe* → *abhob, abgehoben*.

## Left as is, for the team

- On a phone, the gauge titles *KI-Fortschritt* and *KI-Sicherheit* break onto two lines (*KI-Fort-schritt*) while the
  round's delta chip is shown beside them. Readable, not cut; a layout tweak (smaller chip, or the title over the
  chip) would fix it in every long language.
- Length warnings that remain (`npm run i18n:check -- de`) are the glossary's word lists and three short labels
  (*Krankenschwester im Ruhestand in Lyon*, *Die Supermächte rasten um die Wette*): accepted.

## Second review (Dec 2026)

After the owner found some sentences hard to follow, the whole game was read again in German as a player (two
seeded games, seeds 3 and 9, dumped with `scripts/i18n-corpus.mjs`), then all 2,078 keys of `src/i18n/de.json` were
read one by one beside the English, family by family, checking each template with the fillers the code gives it.
The rebuilt corpus was then read without the English, and the screens were screenshotted (`?lang=de`, 1280×800 and
390×844): nothing is cut. 51 strings were changed. The commits are titled "German second review: …".

The first review had left the German in good shape; most fixes this time are about clarity in context: templates
whose filler broke the grammar (a card name as a subject, an ending title after a preposition), words that could be
read two ways (*Stimme für KI*, *ausrichten*, *nicht mehr belegt*), screen-reader lines that sounded like notes
(*Diese Runde 4 tiefer, schlechter*), and a few headlines that lost a detail of the English.

### Terms (final)

The table of the first review stands, with these additions and changes:

| English | German |
|---|---|
| You speak for Europe on AI | **Du sprichst für Europa in Sachen KI** (not *Europas Stimme für KI*, which reads as "a voice in favour of AI") |
| a game device / a game shortcut (the audit) | **Nur im Spiel** (card face), **Diese Karte gibt es nur im Spiel** (Details), **Spielmechanik** (request note); never *Spielkniff* |
| Host US–China talks (card) | **USA und China an einen Tisch** (*Gespräche … ausrichten* also reads as "align the talks") |
| Open / Dependent as the badge's value | **„Offen“ / „Abhängig“**, quoted and capitalised as on the badge when the value is meant (*Europas KI muss außerdem „Offen“ sein*); plain *offen* only as an ordinary adjective |
| The superpowers paused / raced / broke apart (world, at the end) | **legten eine Pause ein / lieferten sich ein Wettrennen / brachen miteinander** |
| the ultimate national security asset (CFG quote) | **der wichtigste Faktor der nationalen Sicherheit** |
| verified part unchanged ("no more verified") | **belegter Teil unverändert** |
| Up / Down {n} this round, better / worse (gauge descriptions) | **In dieser Runde um {n} gestiegen: gut. / … gesunken: schlecht.** |
| UK and Norway join / Canada joins / Japan and South Korea join | kept: **Briten und Norweger dabei / Kanada dabei / Japan und Südkorea dabei** (short enough for the card face) |

### Register and typography

Unchanged from the first review: **du** to the player everywhere, characters speaking for a country or a firm use
**ihr/euer** for Europe; Léa colloquial, Mum *Mein Schatz … Alles Liebe, Mama*, Malik enthusiastic then quiet.
Quotes „ “, dash – with spaces, minus −, *931.690 €*, *1.250 Megawatt*, *85 %*. Names of threats, cards, worlds and
gauges go after a colon in templates (*Hätte Europa vorbereitet: {names}*, *entscheidet diese Anzeige über die Welt:
{gauge}*), never as a grammatical subject or after a preposition that would need a case ending.

### The 15 most significant fixes

1. `intro.0.title` — *Du bist Europas Stimme für KI* → *Du sprichst für Europa in Sachen KI* (the old title could
   mean "you are Europe's voice in favour of AI").
2. `card.audit.text/short/proposal`, `ui.request.echoGame` — *Spielkniff* ("game trick") → *Nur im Spiel* /
   *Diese Karte gibt es nur im Spiel* / *Spielmechanik* ("only in the game", "a game device").
3. `card.talks.name` — *Gespräche USA–China ausrichten* (also "align the talks") → *USA und China an einen Tisch*
   ("bring the US and China to one table", as on the card's face).
4. `ui.gauge.upBetter/downWorse/upRound/downRound/verified…` — *Diese Runde 4 tiefer, schlechter* → *In dieser Runde
   um 4 gesunken: schlecht* ("down 4 this round: bad"), what a screen reader says on every gauge.
5. `engine.advisor.stalls` — *Wenn die KI stagniert, entscheidet, ob Europa zusammenhält* (subjectless) → *Stagniert
   die KI, kommt es darauf an, ob Europa zusammenhält* ("if AI stalls, what matters is whether Europe holds together").
6. `help.rules.1` — *Hebt die KI nicht ab, bestimmt sie das Abzeichen* ("it [the AI] decides the badge") → *Hebt die
   KI nicht ab, bestimmt das Abzeichen „Europas KI“ die Welt* ("the badge decides the world").
7. `ui.end.wouldHavePrepared` — *{names} hätte Europa vorbereitet* (wrong with two cards) → *Hätte Europa
   vorbereitet: {names}*.
8. `engine.safety.noMoreVerified(Change)` — *KI-Sicherheit: nicht mehr belegt* ("no longer verified") → *KI-Sicherheit:
   belegter Teil unverändert* ("verified part unchanged").
9. `ui.worlds.aiDecides` — *Offen führt zu {good}* (an ending title after *zu* clashes in case) → *„Offen“ führt zum
   Ende „{good}“* ("Open leads to the ending '…'").
10. `ui.worlds.ifTips` — *entscheidet Kooperation USA–China über die Welt* (no article) → *entscheidet diese Anzeige
    über die Welt: Kooperation USA–China*.
11. `social.se_chip_smuggling.headline` — *Antwerpener Zoll beschlagnahmt KI-Chips auf dem Weg nach China* (the
    smuggling was lost) → *Zoll in Antwerpen beschlagnahmt KI-Chips, die nach China geschmuggelt werden sollten*.
12. `social.se_reskilling.headline` — *In Warschau beenden die ersten nach KI-Entlassungen Umgeschulten ihre
    Ausbildung – die neuen Jobs stehen bereit* (hard to parse) → *In Warschau machen die ersten Umgeschulten nach
    KI-Entlassungen ihren Abschluss – und haben schon einen neuen Job*.
13. `voice.v_callcentre` — *Dann stoppten sie unsere Zeit* ("then they stopped our time") → *Dann kam die Stoppuhr*
    ("then came the stopwatch", i.e. they timed us).
14. `jobShock.job_shock_2.why` — *trägt ein billiger KI-Fernarbeiter die Jobverluste über die Programmierer hinaus*
    (calque) → *sorgt ein billiger KI-Fernarbeiter dafür, dass nicht mehr nur Programmierer ihren Job verlieren*.
15. `world.rupture.explain`, `request.mk_visa.learnMore` — *das höchste Gut der nationalen Sicherheit* ("the highest
    good") → *der wichtigste Faktor der nationalen Sicherheit*.

Also: *Zinslast* → *Kreditkosten* (Italy's borrowing costs); *nachgiebig* → *zu nachgiebig gegenüber Rivalen*
(the talks card); *Ohne Inspektoren übernehmen Labore wenig* → *… nutzen Labore wenig davon*; *mehr Gehalt
bekommen* → *eine Gehaltserhöhung bekommen* (Léa); *die übliche Drift* → *die üblichen kleinen Verschiebungen*;
*Ihr regelt etwas, das niemand überhaupt sehen kann* → *Ihr wollt etwas regeln, das niemand sehen kann*;
*Er wird es, wenn sie in den Krieg ziehen* (dangling *er*) → *Es wird unser Kampf, sobald sie in den Krieg ziehen*;
the heading line's and the worlds screen's „Offen“ quoted as on the badge.

### Needs code or English changes

- **Double space in the selection announcement**: after the list of changes, the live region says *… Zusammenhalt
  64 → 63.  Wenn die KI jetzt abhöbe: …* (two spaces: an empty part between them). Same in English (corpus,
  `[said] Selected … Social cohesion 64 → 63.  If takeoff happened now: …`). Harmless on screen, but a sign of an
  empty sentence being joined.
- **". ." after a card with no gauge effect**: the first corpus (before this review) announced *Unabhängige Prüfung
  gewählt. . Mit Tab zu „Bestätigen“* (English: *Selected Independent audit. . Tab to Confirm.*). The rebuilt corpus
  on the current branch no longer shows it; worth a test so it does not come back.
- **`ui.heading.early`** says the other gauges join "next round", but the two placeholders under it say *from round
  2* and *from round 3* (Social cohesion). The English has the same mismatch.
- **`engine.safety.noMoreVerified`**: the English "AI safety: no more verified" can be read as "no longer verified";
  "AI safety: verified part unchanged" would be clearer in the source too.
- Length warnings left on purpose (`npm run i18n:check -- de`): the glossary's word lists, the mother's role, and
  `world.pause.how` / `world.race.how` (*Die Supermächte legten eine Pause ein / lieferten sich ein Wettrennen*),
  which are sentences in the ending's "Warum:" line, not labels.
