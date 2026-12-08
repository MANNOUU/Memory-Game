# Rapport de projet : Jeu de mémoire

**Auteur :** Mannou Kra | **Date :** Décembre 2026

## Phase 4 : minuterie

### Objectif

Cette étape ajoute un chronomètre pour mesurer la durée de la partie. Il se déclenche au premier coup du joueur et continue de tourner jusqu’à ce que toutes les paires de cartes aient été formées. Les quatre instructions de la phase sont traitées de la façon suivante :

- **Instruction 1** : mettre en place un minuteur pour suivre la durée de la partie (section 1) ;
- **Instruction 2** : démarrer le chronomètre au premier mouvement du joueur (section 2) ;
- **Instruction 3** : mettre à jour le chronomètre en temps réel (section 3) ;
- **Instruction 4** : arrêter le chronomètre quand toutes les paires sont appariées (section 4).

### 1. Mise en place du minuteur

Un panneau « Temps » est affiché en haut du plateau, à côté des panneaux « Coups » et « Score ». Il montre la durée au format `mm:ss` (par exemple `01:25`). Le programme utilise deux variables : `startAt` (l’heure de départ) et `timer` (l’identifiant de la minuterie JavaScript). La fonction `fmt()` convertit une durée en millisecondes en texte `mm:ss`.

```js
function fmt(ms) {
  var s = Math.floor(ms / 1000), m = Math.floor(s / 60);
  return String(m).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
}
```

### 2. Démarrage au premier mouvement

Le chronomètre ne démarre pas au chargement de la page. Il démarre au premier clic du joueur sur une carte. La fonction `flip()` vérifie qu’aucune minuterie ne tourne et qu’aucun coup n’a été joué, puis appelle `startTimer()`. Les clics suivants ne relancent pas le chronomètre.

```js
if (!timer && matched === 0 && moves === 0) startTimer();
```

### 3. Mise à jour en temps réel

La fonction `startTimer()` enregistre l’heure de départ avec `Date.now()`, puis utilise `setInterval` pour rafraîchir l’affichage toutes les 250 ms. À chaque rafraîchissement, le temps affiché est calculé en soustrayant l’heure de départ à l’heure actuelle. Cette méthode reste exacte même si le navigateur ralentit la minuterie, par exemple quand l’onglet est en arrière-plan, ce qui n’est pas le cas d’un simple compteur qui ajoute 1 chaque seconde.

```js
function startTimer() {
  startAt = Date.now();
  timer = setInterval(function () {
    timeEl.textContent = fmt(Date.now() - startAt);
  }, 250);
}
```

### 4. Arrêt à la fin de la partie

Quand la dernière paire est trouvée, la fonction `finish()` appelle `stopTimer()`, qui arrête la minuterie avec `clearInterval`. Le temps final est calculé une dernière fois, affiché dans le panneau « Temps », puis repris dans la fenêtre de félicitations.

```js
function stopTimer() {
  if (timer) { clearInterval(timer); timer = null; }
}
```

### Redémarrage

La fonction `newGame()` arrête la minuterie, remet l’affichage à `00:00` et réinitialise `startAt`. Le chronomètre repart donc de zéro, et attend de nouveau le premier clic du joueur pour démarrer.

### Scénarios de vérification

| Scénario | Résultat attendu |
|:---------|:-----------------|
| Chargement de la page | Le temps affiche 00:00 et ne bouge pas |
| Premier clic sur une carte | Le chronomètre démarre |
| Pendant la partie | Le temps augmente en direct |
| Dernière paire trouvée | Le chronomètre s’arrête et le temps final reste affiché |
| Clic sur « Rejouer » ou « Recommencer » | Le temps revient à 00:00 et attend le premier clic |

### Conclusion de la phase 4

La phase 4 complète le jeu avec un chronomètre précis qui démarre au premier mouvement, s’actualise en temps réel et s’arrête à la fin de la partie. Avec les trois phases précédentes, le jeu de mémoire est complet : un plateau mélangé à chaque partie, le retournement et l’association des cartes, un score avec retour d’information, et une mesure de la durée de la partie.
