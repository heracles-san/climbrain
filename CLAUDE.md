# CLAUDE.md — Climbrain

## Vue d'ensemble du projet

**Climbrain** est une simulation jouable sur écran classique (démo / prototype) reproduisant
l'expérience d'une activité physique et mentale pratiquée dans des tours futuristes appelées
**Peak Portals**. Le joueur contrôle son personnage via clavier (fallback) ou capteur de
mouvement / caméra. L'écran simule la vue intérieure d'un Peak Portal pendant une ascension.

Stack : **HTML + CSS + JavaScript vanilla**. Aucun framework, aucun bundler.
Priorité absolue : **architecture propre et extensible dès le départ**.
Le jeu est solo en premier lieu, mais doit être conçu pour accueillir un mode multijoueur
sans refonte majeure.

---

## Histoire & Univers

### Le monde

Dans un futur proche, des tours monumentales appelées **Peak Portals** ont été construites
dans les grandes villes. Ce sont des espaces de loisir et de dépassement de soi où les gens
viennent pratiquer le **Climbrain** — une activité qui mêle effort physique et réflexion.

L'intérieur d'un Peak Portal ressemble à une grande arène verticale : les murs sont des
écrans géants qui projettent l'environnement de la simulation en cours (à l'image des box
NeoXperiences). Au centre, une plateforme monte lentement comme un ascenseur. Le joueur
se tient dessus et interagit avec les projections autour de lui.

### L'activité : Le Climbrain

Le Climbrain est une **mission d'ascension** structurée en trois mécaniques :

**1. Les cases de saut**
Au sol de la plateforme, une grille de cases s'affiche. Toutes les ~3 secondes, synchronisé
avec la montée, le joueur doit sauter sur les bonnes cases.
- Niveaux bas : les bonnes cases s'allument en temps réel → réactivité pure
- Niveaux hauts : un pattern s'affiche brièvement puis disparaît → mémorisation + réactivité
- Mauvaise case ou pas de saut = pas de points, jamais d'élimination

**2. Les mini-jeux d'ascension**
Pendant la montée, la tour pose des épreuves au joueur via les murs-écrans :
- **Reflex Gate** : frapper des cibles qui apparaissent sur le mur dans le temps imparti
- **Ghost Run** : esquiver des obstacles qui traversent l'espace avec son corps
- **Cipher Lock** : reproduire une séquence ou répondre à une énigme rapide
Chaque mini-jeu réussi = points bonus cumulés

**3. La validation finale**
Une fois le dernier étage atteint, le score total est calculé :
`Score = cases réussies × multiplicateur + bonus mini-jeux`
Le joueur valide sa mission et obtient son titre de **Climbrainer** avec un rang affiché.

### Ton narratif
Décalé et stylisé — cool, jamais trop sérieux. Le Climbrain est un sport tendance, les
personnages ont de la personnalité, les feedbacks sont expressifs sans être agressifs.

---

## Personnages jouables

4 personnages, mêmes capacités, designs radicalement différents.
Tous débloqués dès le début, aucune progression liée aux personnages.

### Peter — Le Vétéran
- **Âge** : 38 ans — **Sexe** : Masculin
- **Style** : Néo-Alpiniste
- **Palette** : Blanc et Bleu
- **Trait distinctif** : Lunettes de ski
- **Crédo** : *"J'ai déjà grimpé tous les sommets qui survolent la terre, je ne ferai pas
  d'exception pour ceux des simulations !"*
- **Profil** : Le vétéran des cimes réelles. Son égo est en jeu. Il traite le Climbrain
  comme une formalité — et parfois ça le perd.

### Arnold — Le Gamer
- **Âge** : 25 ans — **Sexe** : Masculin
- **Style** : Geek décontracté
- **Palette** : Gris et Vert
- **Trait distinctif** : Pull Angry Birds
- **Crédo** : *"C'est un jeu non ? Alors go tryhard."*
- **Profil** : Le gamer qui traite le Climbrain comme un jeu vidéo. Décontracté en
  apparence, redoutable sur les mini-jeux de réflexes.

### Jenny — La Passionnée
- **Âge** : 20 ans — **Sexe** : Féminin
- **Style** : Sportive
- **Palette** : Noir et Rouge
- **Trait distinctif** : Casquette holographique (style futuriste)
- **Crédo** : *"Le Climbrain c'est toute ma vie ! Vivement le prochain module d'ascension !"*
- **Profil** : La fan absolue. Le Climbrain est son identité, elle connaît chaque épreuve
  par cœur et ça se voit dans chaque mouvement.

### Gabriel — L'Influenceuse
- **Âge** : 29 ans — **Sexe** : Féminin
- **Style** : Rock'n'roll / Tron
- **Palette** : Noir et Violet
- **Trait distinctif** : Affichage "GAB" en néon sur son t-shirt
- **Crédo** : *"Vous connaissez pas le phénomène Gab de Peak Portal sur les réseaux ?
  Vous l'avez devant vous !"*
- **Profil** : L'égérie des Peak Portals. Elle joue autant pour la caméra que pour le score.
  Iconique, imprévisible.

---

## Direction artistique

### Ambiance générale
Intérieur d'un Peak Portal vu de l'intérieur pendant une ascension.
- Fond : noir profond, quasi vide
- Éléments architecturaux : lignes géométriques fines, grilles lumineuses, profondeur simulée
- Projections : néon vif, animations fluides, feedback visuel immédiat sur chaque action
- Lisibilité maximale : tout élément interactif doit être reconnaissable à 2 mètres de distance

### Palette
| Rôle                   | Couleur          | Hex     |
|------------------------|------------------|---------|
| Fond principal         | Noir spatial     | #05050F |
| Accent primaire        | Cyan électrique  | #00F0FF |
| Accent secondaire      | Violet signal    | #B400FF |
| Validation / succès    | Vert plasma      | #00FF8C |
| Erreur / raté          | Rouge néon       | #FF2D55 |
| Neutre UI              | Blanc froid      | #DCE8FF |
| Plateforme / structure | Gris métal       | #1A1A2E |

### Zones d'ascension (ambiance visuelle évolutive)
- **Zone basse (0–33%)** : Infrastructure brute — grilles, câbles, béton virtuel
- **Zone médiane (33–66%)** : Noyau de données — flux lumineux, plateformes instables
- **Zone haute (66–100%)** : Espace signal — quasi vide, ultra néon, tout devient abstrait

### Typographie
Police : monospace ou géométrique sans-serif (ex : `Space Grotesk` ou `Orbitron`)
- Score : grand, permanent, visible en haut d'écran
- Timer mini-jeux : barre de progression néon (circulaire ou horizontale)
- Transitions : flash rapide + son court, jamais de loading screen

### Son (lignes directrices)
- Musique : électro / synthwave instrumental, tempo moyen-rapide
- Case réussie : clic net + micro-jingle ascendant
- Mini-jeu réussi : chord court satisfaisant
- Erreur : son bref non punitif (pas de game over)
- Sommet atteint : montée musicale + explosion visuelle néon

---

## Stack technique

| Couche              | Technologie                                           |
|---------------------|-------------------------------------------------------|
| Rendu               | Canvas 2D API (HTML5)                                 |
| Logique             | JavaScript vanilla ES2022+ (modules natifs)           |
| Détection mouvement | MediaPipe Pose (CDN) — abstrait derrière `InputLayer` |
| Audio               | Web Audio API                                         |
| Persistance         | LocalStorage (scores, config)                         |
| Style UI            | CSS variables + feuille globale `ui.css`              |

---

## Structure des fichiers

```
/
├── index.html                  # Point d'entrée unique
├── CLAUDE.md                   # Ce fichier
├── style/
│   └── ui.css                  # Styles globaux, variables CSS néon
├── src/
│   ├── main.js                 # Bootstrap, initialisation
│   ├── engine/
│   │   ├── GameLoop.js         # requestAnimationFrame, delta time
│   │   ├── StateMachine.js     # Gestion des états du jeu
│   │   ├── Camera.js           # Scroll vertical, viewport
│   │   └── EventBus.js         # Pub/sub interne découplé
│   ├── input/
│   │   └── InputLayer.js       # Abstraction capteur (keyboard fallback inclus)
│   ├── scenes/
│   │   ├── MenuScene.js        # Sélection personnage + démarrage
│   │   ├── ClimbScene.js       # Scène principale d'ascension
│   │   ├── MinigameScene.js    # Overlay mini-jeu pendant l'ascension
│   │   └── ResultScene.js      # Score final + rang Climbrainer
│   ├── player/
│   │   ├── Player.js           # État, position, animations
│   │   └── characters/
│   │       ├── Peter.js
│   │       ├── Arnold.js
│   │       ├── Jenny.js
│   │       └── Gabriel.js
│   ├── level/
│   │   ├── LevelGenerator.js   # Génération procédurale des zones
│   │   └── Zone.js             # Segment (climb normal / minigame trigger)
│   ├── grid/
│   │   ├── GridManager.js      # Grille de cases au sol
│   │   └── GridPattern.js      # Génération des patterns (réactif / mémorisation)
│   ├── minigames/
│   │   ├── MinigameRunner.js   # Chargeur + timer + résultat
│   │   ├── BaseMinigame.js     # Interface commune à implémenter
│   │   ├── ReflexGate.js       # Frapper des cibles dans le temps imparti
│   │   ├── GhostRun.js         # Esquiver des obstacles avec son corps
│   │   └── CipherLock.js       # Reproduire une séquence / énigme rapide
│   ├── hud/
│   │   └── HUD.js              # Score, altitude, timer mini-jeu
│   └── shared/
│       ├── AssetLoader.js
│       ├── AudioManager.js
│       └── Leaderboard.js
└── assets/
    ├── sprites/
    │   ├── peter/
    │   ├── arnold/
    │   ├── jenny/
    │   └── gabriel/
    ├── sounds/
    └── config.json
```

---

## Principes d'architecture

### 1. Découplage via EventBus
Tous les modules communiquent via `EventBus` (pub/sub). Pas d'import circulaire.
Exemples :
- `InputLayer` émet `input:move` → `Player` l'écoute
- `GridManager` émet `grid:success` / `grid:miss` → `HUD` et `ScoreManager` écoutent
- `MinigameRunner` émet `minigame:complete` → `ClimbScene` reprend l'ascension

### 2. StateMachine pour les états du jeu
```
MENU → PLAYING → MINIGAME → RESULTS → MENU
```
Chaque état est une `Scene` avec les méthodes : `enter()`, `update(delta)`, `render(ctx)`, `exit()`.

### 3. InputLayer abstrait
`InputLayer` expose une interface unifiée :
```js
{ bodyLeft, bodyRight, bodyUp, jump, poseData }
```
- En développement : fallback clavier (flèches + espace)
- En production : MediaPipe Pose
- Jamais de référence directe à MediaPipe hors de `InputLayer.js`

### 4. MinigameRunner extensible
Chaque mini-jeu étend `BaseMinigame` :
```js
class BaseMinigame {
  start() {}
  update(delta, input) {}
  render(ctx) {}
  destroy() {}
  // Doit émettre 'minigame:complete' avec { success: bool, score: int }
}
```
Ajouter un mini-jeu = créer un fichier dans `/minigames/`, l'enregistrer dans
`MinigameRunner`. Aucune autre modification nécessaire.

### 5. GridManager indépendant
La grille de cases fonctionne en parallèle de l'ascension, pas en dépendance.
Elle reçoit le niveau actuel depuis `LevelGenerator` et adapte son mode :
- `mode: 'reactive'` → cases s'allument en temps réel
- `mode: 'memory'` → pattern affiché brièvement puis caché

### 6. Personnages comme data, pas comme logique
Les 4 personnages partagent exactement la même logique (`Player.js`).
Chaque fichier dans `/characters/` contient uniquement :
- Nom, palette, sprite sheet path, son signature
- Aucune mécanique différente

---

## Config (config.json)

```json
{
  "resolution": { "w": 1080, "h": 1920 },
  "player": { "speed": 300, "jumpForce": 800 },
  "level": {
    "scrollSpeed": 80,
    "minigameTriggerEvery": 500,
    "zones": 3
  },
  "grid": {
    "cols": 4,
    "rows": 4,
    "intervalSeconds": 3,
    "memoryModeStartsAtZone": 2
  },
  "minigames": { "durationSeconds": 15 },
  "scoring": {
    "gridSuccessBase": 100,
    "gridMultiplier": 1.5,
    "minigameBonusBase": 500
  },
  "leaderboard": { "maxEntries": 10 }
}
```

---

## Grammaire de jeu (règles fondamentales)

- **Pas d'élimination** : rater une case ou un mini-jeu ne stoppe jamais l'ascension
- **Score = récompense, pas punition** : l'enjeu est d'optimiser, pas de survivre
- **Lisibilité maximale** : tout élément interactif reconnaissable à 2m de distance
- **Rythme constant** : la plateforme monte toujours, le jeu ne s'arrête pas entre épreuves
- **Rejouabilité** : chaque run est légèrement différente (ordre mini-jeux, patterns de cases)

---

## Règles de développement

- **Un fichier = une responsabilité.** Pas de classes god-object.
- **Pas de `var`.** `const` par défaut, `let` si mutation nécessaire.
- **Modules ES natifs.** `import/export` partout, pas de bundler.
- **Tout ajout de mini-jeu** doit se faire sans toucher aux fichiers existants.
- **Commentaires en français** pour les blocs métier, anglais pour les noms de variables/fonctions.
- Avant toute nouvelle fonctionnalité, se demander : *"est-ce que ça tient en multijoueur ?"*

---

## Roadmap (ordre de développement suggéré)

1. `GameLoop` + `StateMachine` + `MenuScene` (squelette jouable, sélection personnage)
2. `InputLayer` en mode clavier fallback
3. `ClimbScene` basique : personnage qui monte, caméra qui suit, fond néon
4. `GridManager` : grille de cases, mode réactif, scoring
5. `LevelGenerator` : zones procédurales, triggers mini-jeux
6. `MinigameRunner` + `ReflexGate` (premier mini-jeu)
7. `HUD` : altitude + score en temps réel
8. `GhostRun` + `CipherLock`
9. `AudioManager` + effets sonores
10. `InputLayer` : intégration MediaPipe Pose
11. `Leaderboard` + `ResultScene` + rang Climbrainer
12. Polish visuel néon + animations + zones d'ambiance

---

## À ne pas faire

- Pas de jQuery, React, Vue, ou autre framework.
- Pas de CSS framework (Tailwind, Bootstrap...).
- Pas de bundler (Vite, Webpack, Parcel...).
- Pas de logique de jeu dans `index.html`.
- Pas de référence directe à `navigator.mediaDevices` hors de `InputLayer.js`.
- Pas de mécanique différente entre les 4 personnages.
