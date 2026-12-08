# Rapport de projet : Jeu de mémoire

**Auteur :** Mannou Kra | **Date :** Décembre 2026

## Présentation du projet

Ce projet est un jeu de mémoire web développé en HTML, CSS et JavaScript. Le joueur retourne deux cartes à la fois pour retrouver les paires identiques. Le développement est organisé en quatre phases :

1. Phase 1 : configuration du plateau de jeu, fin de partie et redémarrage
2. Phase 2 : retournement et association des cartes
3. Phase 3 : système de notation (nombre de coups)
4. Phase 4 : minuterie

Ce rapport présente pour l’instant la phase 1.

## Phase 1 : configuration du plateau de jeu, fin de partie et redémarrage

### Objectif

Cette phase vise à indiquer clairement au joueur la fin de la partie. Le message de fin doit féliciter le joueur pour sa performance. La fonction de redémarrage doit permettre de commencer une nouvelle partie avec un nouveau plateau, un nouveau score et un nouveau chronomètre. Pour y arriver, il faut d’abord construire le plateau de jeu (instructions 1 à 4 ci-dessous).

### 1. Mise en page en grille (HTML et CSS)

Les cartes sont placées dans un conteneur `div` d’identifiant `board`. Ce conteneur utilise CSS Grid avec 4 colonnes de largeur égale et un espacement de 10 px, ce qui donne un plateau de 4 × 4 = 16 cartes. Chaque carte est carrée grâce à `aspect-ratio: 1`, donc le plateau s’adapte à la largeur de l’écran (460 px maximum), sur ordinateur comme sur téléphone.

```css
.board { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
.card { aspect-ratio: 1; }
```

### 2. Conception des cartes : recto et verso

Chaque carte est un élément `button` (donc utilisable au clavier) qui contient un bloc `.inner` et deux faces :

- **Le verso (`.back`)** est la face visible au départ. Il montre un motif rayé.
- **Le recto (`.front`)** porte le symbole (un emoji). Il est tourné de 180° pour rester caché tant que la carte n’est pas retournée.

```html
<button class="card" data-symbol="🍎">
  <div class="inner">
    <div class="side back"></div>
    <div class="side front">🍎</div>
  </div>
</button>
```

L’effet de retournement repose sur quatre propriétés CSS : `perspective` sur la carte, `transform-style: preserve-3d` sur `.inner`, `backface-visibility: hidden` sur chaque face, et une rotation `rotateY(180deg)` avec une transition de 0,45 s lorsque la carte reçoit la classe `flipped` ou `matched`.

### 3. Stylisation du plateau, des cartes et de leurs faces

- **Plateau et panneaux** : fond bleu-violet clair, panneaux « Coups » et « Temps » en blanc avec une ombre portée, police Fredoka.
- **Verso** : dégradé rayé à 45° en indigo (`repeating-linear-gradient`).
- **Recto** : fond blanc, symbole centré et de taille adaptative (`clamp(1.8rem, 10vw, 3rem)`).
- **Paires trouvées** : fond vert clair et contour vert.
- **Confort d’utilisation** : thème clair ou sombre selon les réglages de l’appareil (`prefers-color-scheme`), animations désactivées si l’utilisateur le demande (`prefers-reduced-motion`) et contour visible au focus clavier.

### 4. Attribution aléatoire des symboles

Le jeu utilise 8 symboles : 🍎 🍋 🍇 🍓 🥝 🍒 🍍 🥥. La liste est dupliquée pour obtenir 16 éléments, puis mélangée avec l’algorithme de Fisher-Yates. Chaque carte reçoit ensuite un symbole, enregistré dans son attribut `data-symbol`. Chaque symbole apparaît donc exactement deux fois, à des positions différentes à chaque partie.

```js
function shuffle(a) {
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var t = a[i]; a[i] = a[j]; a[j] = t;
  }
  return a;
}
```

### 5. Message de fin de partie

Quand les 8 paires sont trouvées, la fonction `finish()` arrête le chronomètre. Après un court délai de 0,6 s, une fenêtre s’affiche au centre de l’écran avec le message « Bravo ! » et le résultat du joueur : le nombre de coups et le temps total. La fenêtre fait partie de la page (et non d’un `alert`), ce qui permet de la styliser et de placer le focus sur le bouton « Rejouer ».

### 6. Fonction de redémarrage

La fonction `newGame()` remet le jeu à zéro :

- elle arrête le chronomètre ;
- elle remet le nombre de coups à 0 et le temps à 00:00 ;
- elle réinitialise les variables internes (première carte retournée, paires trouvées, verrouillage) ;
- elle ferme la fenêtre de félicitations ;
- elle vide le plateau et le reconstruit avec un nouveau mélange.

Elle est appelée au chargement de la page, par le bouton « Recommencer » (en cours de partie) et par le bouton « Rejouer » (dans la fenêtre de fin).

### Scénarios de vérification

| Scénario | Résultat attendu |
|:---------|:-----------------|
| Chargement de la page | 16 cartes face cachée, coups à 0, temps à 00:00 |
| Clic sur « Recommencer » | La disposition des symboles change |
| Toutes les paires trouvées | La fenêtre de félicitations affiche les coups et le temps |
| Clic sur « Rejouer » | Nouveau plateau, compteurs à zéro, fenêtre fermée |
| Écran étroit (téléphone) | La grille reste en 4 colonnes et lisible |

### Conclusion de la phase 1

La phase 1 fournit la base du jeu : un plateau en grille, des cartes à deux faces stylisées, des symboles répartis au hasard, un message de félicitations en fin de partie et un redémarrage complet. Les phases suivantes détaillent le retournement et l’association des cartes (phase 2), le système de notation (phase 3) et la minuterie (phase 4).
