# Rapport de projet : Jeu de mémoire

**Auteur :** Mannou Kra | **Date :** Décembre 2026

## Phase 2 : retourner et associer des cartes

### Objectif

Cette étape vise à rendre le jeu plus interactif en permettant aux joueurs de retourner les cartes et de former des paires. L’animation de retournement doit être fluide et agréable à l’œil. La logique de vérification des paires et de gestion des cartes non appariées doit être précise et garantir une expérience de jeu sans accroc. Les trois instructions de la phase sont traitées de la façon suivante :

- **Instruction 1** : implémenter le JavaScript qui gère le retournement des cartes (section 1) ;
- **Instruction 2** : ajouter des écouteurs d’événements aux cartes pour capturer les clics (section 1) ;
- **Instruction 3** : vérifier les correspondances de cartes et gérer les cartes non appariées (sections 2 à 6).

### 1. Retournement d’une carte au clic

Chaque carte est un bouton. Au clic, la fonction `flip(card)` ajoute la classe `flipped` à la carte. Cette classe déclenche en CSS une rotation de 180° autour de l’axe vertical, avec une transition de 0,45 s, qui fait apparaître le recto (le symbole) à la place du verso.

```css
.card.flipped .inner,
.card.matched .inner { transform: rotateY(180deg); }
```

L’attribut `aria-label` de la carte est mis à jour au même moment (par exemple « Carte 🍎 ») pour que les lecteurs d’écran annoncent le symbole révélé.

**Écouteur d’événement.** Lors de la création de chaque carte, un écouteur `click` est ajouté. Il appelle `flip(c)` et lui transmet la carte sur laquelle le joueur a cliqué.

```js
c.addEventListener("click", function () { flip(c); });
```

**Fluidité de l’animation.** Le retournement anime uniquement la propriété `transform`, avec une transition de 0,45 s et un effet de perspective 3D. Les deux faces de la carte utilisent `backface-visibility: hidden`, donc on ne voit jamais l’arrière d’une face pendant la rotation. Si l’utilisateur a demandé de réduire les animations dans son système (`prefers-reduced-motion`), la transition est désactivée.

### 2. Suivi des deux cartes retournées

Le programme garde en mémoire la première carte retournée dans la variable `first`. Le comportement dépend de cette variable :

- si `first` est vide, la carte cliquée devient la première carte et le jeu attend le clic suivant ;
- si `first` contient déjà une carte, la carte cliquée est la seconde et le jeu compare les deux symboles.

### 3. Comparaison des symboles

La comparaison porte sur l’attribut `data-symbol` des deux cartes, attribué lors du mélange de la phase 1.

```js
if (first.dataset.symbol === second.dataset.symbol) {
  // paire trouvée
} else {
  // paire différente
}
```

### 4. Cas d’une paire trouvée

Les deux cartes reçoivent la classe `matched` : elles restent retournées pour le reste de la partie et passent en vert (fond vert clair et contour vert). Le compteur de paires trouvées augmente de 1 et la variable `first` est vidée pour permettre un nouveau tour. Quand le compteur atteint 8, la partie est terminée et la fonction de fin de partie de la phase 1 est appelée.

### 5. Cas de deux cartes différentes

Les deux cartes reçoivent brièvement une petite animation de secousse (classe `shake`) pour signaler l’erreur, puis, après 0,9 s, les classes `flipped` et `shake` leur sont retirées. Elles se retournent alors face cachée. Ce délai laisse au joueur le temps de mémoriser les deux symboles.

```js
setTimeout(function () {
  [a, second].forEach(function (c) {
    c.classList.remove("flipped", "shake");
  });
  lock = false;
}, 900);
```

### 6. Protections contre les actions parasites

La fonction `flip()` ignore le clic dans trois situations, pour éviter les erreurs de jeu :

- **Plateau verrouillé** : pendant les 0,9 s où deux cartes différentes sont visibles, la variable `lock` vaut `true` et aucune autre carte ne peut être retournée.
- **Carte déjà retournée** : cliquer deux fois sur la même carte ne la compte pas comme une seconde carte.
- **Carte déjà associée** : les cartes d’une paire trouvée ne réagissent plus au clic.

### Scénarios de vérification

| Scénario | Résultat attendu |
|:---------|:-----------------|
| Clic sur une carte | Elle se retourne et montre son symbole |
| Clic sur deux cartes identiques | Elles restent visibles et passent en vert |
| Clic sur deux cartes différentes | Elles se secouent puis se retournent face cachée |
| Clic sur une troisième carte pendant le délai | Rien ne se passe |
| Double clic sur la même carte | Elle n’est pas comptée comme la seconde carte |
| Clic sur une carte déjà associée | Rien ne se passe |

### Conclusion de la phase 2

La phase 2 rend le jeu jouable : le joueur retourne les cartes, le programme compare leurs symboles, garde les paires trouvées visibles et cache les autres après un court délai. Les protections empêchent les clics parasites. La phase 3 ajoute le système de notation pour compter les coups du joueur.
