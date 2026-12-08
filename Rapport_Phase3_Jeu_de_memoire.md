# Rapport de projet : Jeu de mémoire

**Auteur :** Mannou Kra | **Date :** Décembre 2026

## Phase 3 : système de notation

### Objectif

Cette étape ajoute un système de score pour suivre les coups du joueur. Le nombre de coups effectués doit être affiché, et le score doit se mettre à jour au fur et à mesure de la partie. Les quatre instructions de la phase sont traitées de la façon suivante :

- **Instruction 1** : créer un système de notation pour suivre les mouvements du joueur (section 1) ;
- **Instruction 2** : afficher le nombre de coups effectués (section 2) ;
- **Instruction 3** : calculer et mettre à jour le score au fur et à mesure de la progression (section 3) ;
- **Instruction 4** : fournir un retour d’information en fonction des performances du joueur (section 4).

### 1. Suivi des mouvements du joueur

Un coup correspond à une tentative, c’est-à-dire à deux cartes retournées. Le programme utilise deux variables : `moves` (nombre de coups) et `score` (points). Le compteur de coups augmente de 1 au moment où le joueur retourne la seconde carte. Les deux variables sont remises à zéro par la fonction `newGame()` à chaque nouvelle partie.

```js
moves++; movesEl.textContent = moves;
```

### 2. Affichage du nombre de coups

Un panneau « Coups » est placé en haut du plateau, à côté des panneaux « Score » et « Temps ». Sa valeur est mise à jour après chaque tentative. La zone est déclarée `aria-live="polite"`, donc les lecteurs d’écran annoncent les changements. Le nombre de coups est aussi rappelé dans la fenêtre de fin de partie.

### 3. Calcul et mise à jour du score

Le score suit deux règles simples :

- **+100 points** pour chaque paire trouvée ;
- **−10 points** pour chaque tentative ratée, sans que le score puisse descendre sous 0.

```js
var POINTS = 100, PENALTY = 10;

// paire trouvée
score += POINTS;

// deux cartes différentes
score = Math.max(0, score - PENALTY);

scoreEl.textContent = score;
```

Le score maximal est de 800 points (8 paires trouvées sans aucune erreur). Comme il y a toujours 8 paires à trouver, chaque coup raté retire 10 points au maximum possible :

| Coups joués | Tentatives ratées | Score final |
|:-----------:|:-----------------:|:-----------:|
| 8 | 0 | 800 |
| 12 | 4 | 760 |
| 20 | 12 | 680 |

### 4. Retour d’information au joueur

Le joueur reçoit des informations à deux moments.

**Pendant la partie**, un message s’affiche sous les panneaux après chaque tentative :

- paire trouvée : « Bravo, paire trouvée ! +100 points » ;
- paire ratée : « Raté, mémorisez bien les positions. −10 points ».

**À la fin de la partie**, la fenêtre de félicitations affiche le score final, un nombre d’étoiles et un message selon le nombre de coups joués. La fonction `rate()` fait cette évaluation.

```js
function rate(m) {
  if (m <= 12) return { stars: 3, msg: "Excellent ! Quelle mémoire !" };
  if (m <= 18) return { stars: 2, msg: "Très bien joué !" };
  if (m <= 24) return { stars: 1, msg: "Bien joué, vous pouvez encore progresser." };
  return { stars: 0, msg: "Continuez à vous entraîner, vous allez y arriver." };
}
```

| Coups | Étoiles | Message |
|:-----:|:-------:|:--------|
| 12 ou moins | ★★★ | Excellent ! Quelle mémoire ! |
| 13 à 18 | ★★☆ | Très bien joué ! |
| 19 à 24 | ★☆☆ | Bien joué, vous pouvez encore progresser. |
| 25 ou plus | ☆☆☆ | Continuez à vous entraîner, vous allez y arriver. |

### Scénarios de vérification

| Scénario | Résultat attendu |
|:---------|:-----------------|
| Début de partie | Coups à 0, score à 0 |
| Retourner deux cartes | Le nombre de coups augmente de 1 |
| Trouver une paire | Score +100 et message d’encouragement |
| Retourner deux cartes différentes | Score −10 (jamais sous 0) et message d’erreur |
| Fin de partie | Fenêtre avec coups, temps, score, étoiles et message |
| Clic sur « Rejouer » ou « Recommencer » | Coups et score remis à 0 |

### Conclusion de la phase 3

La phase 3 donne au joueur un objectif mesurable : faire le moins d’erreurs possible pour obtenir le meilleur score. Les coups et le score se mettent à jour en direct, et le joueur reçoit des messages pendant la partie, puis une évaluation à la fin. La phase 4 ajoute la minuterie qui mesure la durée de la partie.
