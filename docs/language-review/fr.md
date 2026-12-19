# Relecture française

Relecture de `src/i18n/fr.json` contre l’anglais de référence (`src/i18n/en.json`, conventions dans
`docs/LANGUAGE_REVIEW.md`). Objectif : un français naturel, écrit comme par un auteur de jeu francophone, pas traduit.

## Termes du jeu

| Concept (anglais) | Français | À éviter |
|---|---|---|
| AI progress (la jauge horloge) | **Progrès de l’IA** | capacités de l’IA, puissance de l’IA |
| takeoff, AI takes off | **décollage**, l’IA **décolle** | point de bascule, singularité |
| AI safety, verified / labs claim | **Sûreté de l’IA** : ce qui est **vérifié**, ce que les **labos annoncent** | sécurité de l’IA (pour la jauge), confiance |
| real safety | la **sûreté réelle**, « la vérité » | |
| US–China cooperation, Pause / Race / Rupture | **Coopération États-Unis–Chine**, zones **Pause / Course / Rupture** | |
| Social cohesion | **Cohésion sociale** | |
| Influence | **Influence** (majuscule) | points, budget |
| Europe’s AI: Open / Dependent | **L’IA de l’Europe : Ouverte / Dépendante** | |
| round | **tour** (six mois) | manche |
| a policy card | **une décision** (« carte » désigne toujours la carte du monde) | carte |
| request | **demande** | requête |
| the AI Office | **le Bureau de l’IA** | Office de l’IA |
| the labs cut Europe off | les labos **débranchent l’Europe** / menacent de la débrancher | couper l’Europe |
| “controlled pilot” | « projet pilote encadré » | pilote contrôlé |
| In this story / In AI 2027 / In the CFG scenarios | **Dans cette histoire** / **Dans AI 2027** / **Dans les scénarios du CFG** | |
| Breaking news | **Flash info** | |

## Registre

- Interface, aide, astuces, décisions : **vous**, phrases courtes, présent, vocabulaire courant.
- Léa, Malik et la mère tutoient le joueur. Léa : chaleureuse, drôle, concrète (le marché, Hugo, la Croix-Rousse) ;
  signe « L. ». La mère : attentionnée et pratique, ouvre « Mon trésor, », juge l’IA à ce qui arrive aux patients,
  signe « Bisous, Maman ». Malik : enthousiaste puis déchiré, parle « boîte », « boulot » ; signe « M. ».
- Personnages des demandes : chacun parle à la première personne avec sa voix (Dana Whitfield directe et
  transactionnelle, Li Wen polie et imagée, Marcus Hale vendeur, Dr Moreau précise et méfiante, etc.).
- Titres de presse : brefs, au présent, sans point final. Témoignages : oraux, un détail concret.

## Typographie

- Espace insécable (U+00A0) avant « : » ; espace fine insécable (U+202F) avant « ; ? ! » et à l’intérieur des
  guillemets « ».
- Apostrophe typographique ’, points de suspension …, tiret demi-cadratin dans les paires (États-Unis–Chine) et
  intervalles (30–59), signe moins − dans les nombres.
- Nombres : espace fine insécable comme séparateur de milliers (931 690 €).
- Pas de majuscule aux mois ni aux nationalités adjectivales ; « M. », « Mme », « Dr » sans point final pour Dr.
- Gabarits (`engine.*`) : jamais d’adjectif accordé avec un nom invisible ; les jauges de fin (`engine.ending.*`)
  ne reçoivent que la Sûreté de l’IA ou la Cohésion sociale, toutes deux féminines (« la {gauge} était à… »). Le
  conseiller cite une décision entre guillemets (« {card} » aiderait), sans « La carte ».

## Relecture du 27 octobre 2026

Toutes les familles relues contre l’anglais (≈ 700 chaînes modifiées sur 2 074) : fins, mondes, épilogues, lettres,
demandes, décisions, titres, témoignages, événements sociaux, menaces, flashs info, jalons, fuites, interface, aide,
astuces, glossaire, gabarits. Vérification visuelle (`SHOTS_QUERY=lang=fr node scripts/shots.mjs`) à 1280×800 et
390×844 : pas de débordement.

### Les dix corrections les plus marquantes

| Clé | Avant | Après |
|---|---|---|
| `epilogue.hot_war.lea` | La guerre est à l’autre bout du monde, et dans ma cuisine : … chaque soir les infos montrent des machines qui combattent des machines. | La guerre est à l’autre bout du monde, et pourtant jusque dans ma cuisine : … chaque soir, aux infos, des machines se battent contre des machines. |
| `epilogue.hot_war.malik` | J’ai aidé à construire ce avec quoi ils se battent. | J’ai aidé à construire les armes de cette guerre. |
| `ending.loss_of_control.story` | Chacune voulait autre chose. Rien de tout cela n’était ce que nous voulions. | Chacune poursuivait son propre but. Aucun n’était le nôtre. |
| `ending.cognitive_revolution.story` | C’était la voie la plus dangereuse, et cette fois elle a tenu … l’économie grandit au-delà de ce que quiconque comprend. (temps mélangés) | C’était le pari le plus dangereux, et cette fois il a réussi … l’économie a dépassé l’entendement de quiconque. |
| `threat.blackmail.name` (et 15 autres) | Menace de couper l’Europe | Menace de débrancher l’Europe |
| `ending.unstable_pause.story` | un « pilote contrôlé » a discrètement relancé la course | un « projet pilote encadré » a discrètement relancé la course |
| `engine.advisor.*` | La carte « {card} » nous protégerait. (« carte » = la carte du monde) | « {card} » nous protégerait. |
| `engine.ending.below` | Sûreté de l’IA était à 59 … (article manquant à l’écran) | La Sûreté de l’IA était à 59 … |
| `request.jn_whistleblowers.left.why` | Les critiques disent que l’Europe abandonne les lanceurs d’alerte (1,8× l’anglais) | L’Europe accusée de lâcher ses sources |
| `letter.mum1_diabetic` | Je l’ai écrit en rouge sur son dossier. Vieilles habitudes. | Je l’ai noté au stylo rouge sur sa feuille. On ne se refait pas. |

## Second review (Dec 2026)

Deuxième relecture, après le retour du propriétaire (« certaines phrases sont difficiles à comprendre »). Méthode :
lecture en contexte des deux parties jouées (graines 3 et 9, `/home/claude/corpus/fr.txt`, en isolant les phrases
que le jeu assemble), puis les 2 078 clés une par une contre l’anglais, famille par famille, puis relecture d’un
nouveau corpus (`scripts/i18n-corpus.mjs`) sans l’anglais. 87 chaînes modifiées. La première relecture avait déjà
fait l’essentiel du travail sur le contenu (fins, lettres, demandes) ; les vraies difficultés étaient dans les
phrases assemblées par le jeu (conseiller, ligne sous les jauges, menaces) et dans quelques libellés ambigus.

### Termes (table finale)

| Concept (anglais) | Français | Remarque |
|---|---|---|
| AI progress | **Progrès de l’IA** | |
| takeoff, AI takes off | **décollage**, l’IA **décolle** | |
| AI safety, verified / labs claim | **Sûreté de l’IA** : **vérifié**, les labos **annoncent** | |
| real safety (hidden) | **sûreté réelle** … **(cachée)** | partout : « Sûreté réelle en hausse (cachée) » ; plus de « Vraie Sûreté de l’IA … (non affichée) » |
| US–China cooperation, Pause / Race / Rupture | **Coopération États-Unis–Chine**, **Pause / Course / Rupture** | |
| Social cohesion | **Cohésion sociale** | |
| Influence | **Influence** | |
| Europe’s AI: Open / Dependent | **IA de l’Europe : Ouverte / Dépendante** | |
| Plateau, big labs / Plateau, open models | **Plateau des grands labos** / **Plateau des modèles ouverts** | avant : « Plateau, grands labos » (illisible dans « ce qui mène à un Plateau, grands labos ») |
| round | **tour** | |
| policy card | **décision** (« carte » = carte du monde) ; jouer une carte = **prendre une décision** ; « Played » = **Prise** | |
| request | **demande** | |
| threat stages Watch / Rising / Imminent | **À surveiller / En hausse / Imminente** | |
| “possible” (a threat that may never strike) | **incertaine** | avant : « possible », lu comme « elle peut arriver » |
| if unprepared (threat markers) | **si l’Europe n’est pas prête** | avant : « sans préparation » |
| Threat to cut Europe off | **Débranchement de l’Europe** (étiquette de carte : **Débranchement**) | avant : « Menace de débrancher l’Europe », qui donnait « Menace à l’horizon : Menace de débrancher l’Europe » |
| the labs cut Europe off | les labos **débranchent l’Europe** | |
| job shocks | **chocs sur l’emploi** (étiquette : **Pertes d’emplois**) | |
| AI Office | **Bureau de l’IA** | |
| Breaking news | **Flash info** | |
| the ASML card | **Faire jouer le levier ASML** | avant : « Monnayer les machines d’ASML » |

### Registre

Inchangé : **vous** dans l’interface, l’aide, les astuces et les décisions ; **tu** pour Léa, Malik et la mère, qui
gardent leur voix (Léa chaleureuse et concrète, la mère attentionnée et pratique, « Mon trésor » / « Bisous, Maman »,
Malik enthousiaste puis déchiré). Les personnages des demandes vouvoient le joueur. Les lignes de coût (`.why`) sont
la voix du jeu (« nos » = l’Europe du joueur).

### Typographie

Espace insécable (U+00A0) avant « : » ; espace fine insécable (U+202F) avant « ; ? ! » et à l’intérieur de « » ;
apostrophe ’ ; signe moins − ; milliers avec espace fine (931 690 €). Un script de contrôle (apostrophes droites,
guillemets anglais, espaces manquantes) ne trouve plus rien dans `fr.json`. Les écarts qui restent à l’écran viennent
du code (voir plus bas).

### Les 15 corrections les plus marquantes

| Clé | Avant | Après | Glose anglaise |
|---|---|---|---|
| `engine.advisor.horizon` (et `.rising`, `.imminent`) | Menace à l’horizon : {threat}, et l’Europe n’est pas prête. | {threat} : menace à l’horizon. L’Europe n’est pas prête. | threat first, no “Threat: Threat to…” |
| `threat.blackmail.name` | Menace de débrancher l’Europe | Débranchement de l’Europe | the cut-off threat |
| `engine.advisor.pause` | … « Réunir Washington et Pékin » rapproche Washington et Pékin. (et « abaisse toutes les barres ») | … elle rend chaque objectif plus facile à atteindre. « {card} » nous en rapprocherait. | no tautology, no calque “bars” |
| `engine.advisor.safety` | … que ces IA sont fiables pour le monde… | … que ces IA soient sans danger dans le monde… | subjunctive, “safe” not “reliable” |
| `engine.advisor.stalls` | « Aider à changer de métier » aiderait les gens à faire confiance… | « {card} » donnerait aux gens confiance dans ce qui arrive. | no “aider … aiderait” |
| `ui.heading.leadStalls` + `world.plateau_*.name` | L’IA pourrait plafonner, ce qui mène à un Plateau, grands labos. | Si l’IA plafonne : un Plateau des grands labos. | parallel to “If takeoff happened now:” |
| `ui.heading.words` / `ui.heading.goal` | Sûreté de l’IA doit atteindre 62 insuffisant | La Sûreté de l’IA doit atteindre 62 : insuffisant. | article and colon |
| `ui.heading.wouldBecome` | … doit atteindre 62, insuffisant deviendrait en bonne voie. | … doit atteindre 62 : en bonne voie (et non plus insuffisant). | readable preview |
| `ui.threat.possible` | Imminente · possible · prête | Imminente · incertaine · prête | “may never happen” |
| `threat.*.marker` | Vol d’IA : −15 sans préparation | Vol d’IA : −15 si l’Europe n’est pas prête | same words as “l’Europe est prête” |
| `ui.decide.sayAnother` | Vous pouvez ajouter une décision, ou Tab pour Confirmer. | Vous pouvez ajouter une décision ; Tab mène au bouton Confirmer. | names the button |
| `request.lea_retrain.right.later` | D’autres programmes sont rabotés pour la financer | … pour payer cette aide | clear antecedent |
| `request.ob_internal_use.left.label` | Les règles s’appliquent | Pas d’exemption | the choice is the exemption |
| `request.jn_publish_tests.left.label` | Laisser au volontariat | Laisser facultatif | plain word |
| `engine.event.keep.detail` | … accusent l’Europe d’être la passoire … | … accusent l’Europe de laisser fuir les modèles … | explicit |

### Needs code or English changes

Ces points ne peuvent pas être réglés dans `fr.json` (lignes du corpus `fr` graines 3 et 9) :

1. **Deux-points codés en dur, sans espace insécable** : `src/ui/screens/ending.ts:28` (« [name] Sûreté de l’IA: 64 … ») et
   `:44` (« Vol d’IA: a frappé, et l’Europe était prête. »), `src/ui/screens/decide.ts:83` (« Devrait marcher: … »), et
   l’étiquette du badge sous les jauges (« IA de l’Europe: »). Il faudrait passer par `engine.colon` / une clé.
2. **Point-virgule codé en dur `'; '`** (le français veut « ; » avec espace fine) : `src/ui/app.ts:577` (« Nouvelle menace
   sur la carte : Incident d’IA, en hausse; Vague… »), `src/ui/fx.ts:182–183` (« Avec un accord : …; … »),
   `src/ui/map.ts:485` (« Menaces sur la carte : Vol d’IA (imminente, prête); … ») et `:522`. Utiliser
   `engine.list.semicolon`.
3. **Collision de traduction** : `decide.ts:83` traduit `c.odds.why` par `tr()`, et « Europe holds together » existe deux
   fois en anglais (`intro.stakes.2` et `engine.odds.holds`) : l’écran affiche « Devrait marcher: Une Europe qui tient
   bon. » au lieu de « Devrait marcher : l’Europe reste unie ». Passer la clé (`tc`) ou un gabarit.
4. **« . . »** : quand une décision ne bouge aucune jauge (l’audit), l’annonce donne « Choisie : Audit indépendant. .
   Tab mène au bouton Confirmer. » (liste vide). Même cause dans les boutons de réponse : « . Va changer : … » (le libellé
   vide devant le point).
5. **Double espace** dans l’annonce après confirmation : « … (40 → 50).  Si l’IA décollait maintenant … ».
6. **Phrases collées sans point** : « Décollage dans ~1 à 2 tours En hausse de 1 ce tour-ci. » (nom accessible de la
   jauge Progrès de l’IA).
7. **Rôle en majuscule au milieu d’une phrase** (`ui.request.sayArrives`) : « Votre mère, Infirmière à la retraite, à
   Lyon, a une demande. », « Li Wen, Émissaire de la Chine à Genève, a une demande. » Le rôle (`character.*.role`) sert
   aussi de titre de carte, où la majuscule est juste ; il faudrait `lcFirst` dans l’annonce (l’anglais a le même défaut :
   « Léa, Your friend in Lyon, a translator, has a request »).
8. **Référence brute dans « D’après : »** : « aiOffice: the AI Office’s evaluation powers (…) » montre un identifiant de
   source (`aiOffice:`) ; même chose avec « …narrow the doubt: aisiO1 ». À corriger dans le `basis` anglais.
9. **Majuscule après deux-points dans la fin** : `engine.ending.*` reçoit le titre de la fin tel quel, donc « … qu’exige une
   course : L’humanité perd le contrôle de l’IA. » mais « … se replier : une Europe otage … » (abaissé). Le traitement de la
   première lettre devrait être le même pour les titres commençant par « L’ ».
