# Antho Fit

Application web de programme sportif, de suivi de séances et de comptage de calories par photo.
Interface en français, thème sombre, accent vert lime, pensée pour le pouce.

Sur un ordinateur, l’app s’affiche dans une **maquette d’iPhone** (390 × 844, coins arrondis,
encoche, barre d’accueil). Sur un écran de moins de 500 px, la maquette disparaît et l’app passe
en plein écran.

## Démarrer

```bash
npm install
npm run dev      # serveur de développement
npm run build    # build de production dans dist/
npm run preview  # prévisualise le build
```

Aucun backend à écrire : publiée comme artefact claude.ai, l'app enregistre ses données dans la
base de l'artefact (capacité `db`), dans le sous-arbre privé du compte qui regarde la page —
elles survivent donc à la fermeture de la page et suivent d'un appareil à l'autre. En dehors de
ce contexte (dev local, hébergement statique), elle retombe sur le `localStorage`
(clés versionnées `anthofit.v1.*`), qui sert aussi de cache et de secours hors ligne.

## Les quatre onglets

**Programme** — un cycle de **huit semaines** à partir du **mardi 22 décembre 2026** : les exercices
ne changent pas, seules les charges progressent. L'accueil affiche « Semaine X sur 8 » (chaque
semaine dure sept jours, de mardi à lundi). La semaine :

| Jour | Séance |
|---|---|
| Lundi | **Push** : développé couché barre, incliné haltères, militaire haltères, élévations latérales, pec deck, extensions triceps (≈ 38 minutes) + marche inclinée |
| Mardi | **Pull** : tirage vertical, tirage horizontal, rowing machine, pull-over poulie, pec deck inversé, curl barre (≈ 38 minutes) + marche inclinée |
| Mercredi | footing facile de 25 minutes, ou street |
| Jeudi | full body : haut du corps, squat, soulevé de terre roumain, abdos (≈ 58 minutes) + marche inclinée |
| Vendredi | **Push**, la même séance que le lundi (≈ 38 minutes) + marche inclinée |
| Samedi | **Pull**, la même séance que le mardi (≈ 38 minutes) + marche inclinée |
| Dimanche | repos |

Une seule séance de jambes par semaine : la séance Legs du jeudi reste à construire, le full body est
encore en place ce jour-là. C'est aussi la seule séance avec les **tractions et les dips assistés**
(3 séries de 8, sans aller à l'échec). Les exercices retirés du programme restent dans le catalogue,
avec leur historique.

Cette semaine seulement (exceptions datées) : mardi 22 décembre, footing à la place de la salle ;
mercredi 23 décembre, full body sans la presse à cuisses (séance de jambes le lendemain), via
`EXCEPTIONS` et `JOURS_EXCEPTIONNELS`. Le mardi 29, le programme normal reprend. Dimanche 27 décembre :
machine assistée en panne, curl barre et extensions triceps (3 × 10-12) à la place des tractions et
des dips assistés (`dos-sans-machine`). Mardi 29 décembre : même panne, tirage vertical (4 séries) à la place des tractions, développé incliné
haltères et extensions triceps à la place des dips, sans la presse à cuisses, pour une heure maximum
(`fullbody-sans-machine`). Mercredi 30 décembre : séance Pull (40 minutes maximum) à la place du footing (`pull-mercredi`), avec trois
nouveaux exercices : rowing machine poitrine appuyée, pull-over à la poulie haute, pec deck inversé.

Pas d'enchaînements ni de supersets : la salle est partagée, un exercice à la fois. Chaque exercice
affiche ses séries, ses répétitions et son temps de repos (modifiable par pas de 15 secondes), la
charge de la **dernière séance** et une **proposition** pour la prochaine (voir plus bas). Rien n'est
abrégé à l'écran : « minutes », « secondes », « répétitions ».

La **marche inclinée** (30 minutes, pente 6 %, vitesse 4,5 km/h) suit chaque séance de salle :
dans l'onglet Séance, un bouton lance le minuteur et une case à cocher l'enregistre. Le footing du
mercredi fonctionne de la même façon.

**Progression automatique** (`src/lib/progression.ts`) : si le haut de la fourchette de répétitions
est atteint sur toutes les séries (au moins trois séries validées, ou toutes celles du programme
s'il y en a moins), l'app propose **+ 2,5 kg** à la séance suivante de cet exercice (la charge est
préremplie, on repart du bas de la fourchette) ; sinon, la même charge. Pour les **tractions et les
dips assistés**, la charge notée est le **poids d'assistance** : plus il est bas, plus on progresse.
La proposition est alors de **5 kg d'assistance en moins**, les records sont les assistances les
plus basses, et la courbe de l'écran Progrès est inversée. Départ des tractions assistées : 35 kg.

Dans `src/data/programme.ts`, `id` est l'identité stable d'une séance et `jour` le jour où elle a
lieu. Les identifiants de l'ancien programme ne sont pas réutilisés : les temps de repos réglés
pour l'ancien programme ne s'appliquent donc pas, et ne s'affichent plus. **L'historique est rangé
par exercice** (identifiant d'exercice), pas par séance : il n'est pas touché par un changement de
programme. L'ancien « squat ou presse à cuisses » (`squat-ou-presse`) est devenu la « Presse à
cuisses », car c'est la presse que l'historique contient ; le squat est un exercice distinct. Les
exercices qui ne sont plus au programme restent dans le catalogue, avec leur historique.

Un jour peut être remplacé à une date précise : `EXCEPTIONS` associe une date à une séance du
programme (la liste est vide pour l'instant), `jourDuJour()` la respecte, et l'accueil affiche la
raison ainsi que le vrai jour de la semaine ; une exception passée ne s'affiche plus.

Le temps de repos est porté par le programme, **séance par séance** : il s'affiche à côté de chaque
exercice. Chaque valeur se modifie par pas de 15 secondes, dans le détail d'un jour, sur la fiche
de l'exercice ou pendant la séance, et la modification est enregistrée pour ce jour-là seulement
(clé `jour:exercice`).

**Séance** — le suivi en direct. Charge et répétitions de chaque série sont préremplies (dernière
séance, ou charge proposée), « valider la série » lance le minuteur de repos réglé sur le temps du
programme (bip + vibration en fin), tout est sauvegardé en continu, et « terminer la séance »
affiche le volume total et les records battus.

**Calories** — le repas est photographié, analysé localement (voir plus bas), puis corrigé à la
main : grammages, remplacement d’un aliment, ajout depuis la base. Anneau de calories, barres de
macros, objectifs réglables, historique des sept derniers jours.

**Progrès** — courbes de charge max et de volume par exercice (recharts), records personnels,
export et import JSON de toutes les données.

### Fiche exercice

Un appui sur un exercice ouvre sa fiche. Elle commence par le **tuto animé** : un mannequin
articulé en SVG rejoue le mouvement en boucle (départ, descente, poussée…), avec bouton
pause et vitesse ×0,5, et les étapes d'exécution écrites en dessous, celle en cours étant
surlignée au rythme de l'animation. Les animations respectent `prefers-reduced-motion` : elles
démarrent en pause si le système demande de limiter les animations.

Vient ensuite le bonhomme SVG de face et de dos (bouton pour basculer)
avec les seize groupes musculaires dessinés séparément — pectoraux, deltoïdes antérieurs /
latéraux / postérieurs, biceps, triceps, avant-bras, abdos, obliques, trapèzes, dorsaux,
lombaires, fessiers, quadriceps, ischio-jambiers, mollets. Les muscles principaux sont en vert
vif, les secondaires en vert pâle, le reste en gris foncé, avec légende. La fiche donne aussi
trois à quatre conseils de technique, l’erreur classique à éviter, le temps de repos modifiable
et l’historique des dernières performances.

## L’estimation par photo (« Bouchée »)

Il n’y a ni serveur ni modèle de vision : la photo est réduite, puis le disque central de l’image
est échantillonné et chaque pixel classé par teinte (vert, rouge, doré, jaune, clair). Les
proportions obtenues donnent une composition d’assiette plausible — légumes, féculent, grillé —
avec des grammages de départ, à corriger ensuite à la main. C’est une base de saisie rapide, pas
une pesée, et l’app le dit clairement à l’écran.

Les photos sont compressées (420 px, JPEG) avant d’être stockées, et celles des repas de plus de
21 jours sont effacées automatiquement pour ne pas saturer le `localStorage`.

## Structure

```
src/
  data/        programme de la semaine, catalogue d'exercices, muscles, animations, étapes,
               base alimentaire
  lib/         stockage versionné, calculs (volume, records, historique), chrono, analyse photo
  components/  maquette d'iPhone, bonhomme SVG, mannequin animé, chrono de repos, éditeur de
               repas, primitives UI
  screens/     Programme, JourDetail, FicheExercice, Séance, Calories, Progrès, Réglages
```

## Les animations

Chaque exercice a une suite de poses clés (`src/data/animations.ts`). Une pose est un jeu
d'angles — inclinaison du torse, bras, avant-bras, cuisse, tibia, pied — et la position du
bassin ; le composant calcule les articulations par cinématique directe, interpole d'une pose
à la suivante avec un lissage, et dessine le matériel (barre, haltères, banc, poulie, barre
fixe, roue) accroché aux poignets calculés. Ajouter un exercice, c'est écrire ses poses et ses
étapes : aucun fichier vidéo, aucune image.

## Sans connexion

L'app est entièrement locale : une fois chargée, elle n'a besoin d'aucun réseau (aucune police ni
ressource externe, la police Inter est embarquée). Trois façons de l'utiliser sans connexion :

- **Page déjà ouverte** (y compris dans l'artefact claude.ai) : si le réseau coupe en pleine
  séance, tout continue de marcher. Ce qui n'est pas encore dans la sauvegarde en ligne est compté
  « en attente » (visible dans Séance et Réglages) et part tout seul au retour du réseau, sans
  recharger la page (`src/lib/sync.ts` : délais d'attente, reprise sur l'événement `online`,
  au retour au premier plan et toutes les 20 s).
- **App installée** : `npm run build` produit dans `dist/` une app installable (manifeste, icônes
  et service worker `sw.js`). Hébergée en https, elle met tous ses fichiers en cache à la première
  visite et s'ouvre ensuite sans connexion, avec ses graphiques. Le service worker n'est volontairement
  pas activé dans l'artefact claude.ai (page republiée à chaque version, un cache permanent y
  servirait d'anciennes versions).
- **Fichier unique** : `npm run build:offline` produit `dist-offline/antho-fit-hors-ligne.html`
  (≈ 800 ko, tout dedans) qui s'ouvre directement depuis le disque.

Hors artefact, il n'y a pas de sauvegarde en ligne : les données restent sur l'appareil, et
l'export/import JSON (onglet Progrès) sert de passerelle. L'import **fusionne** (par identifiant)
au lieu de remplacer : rien n'est supprimé, et une séance présente des deux côtés prend la
version du fichier.

## La sauvegarde

`src/lib/sync.ts` tient la persistance. Au démarrage il demande `claude.use('db')` et
`claude.use('user')` : s'il obtient les deux, il charge le document `data/users/<id>/antho-fit`
(réglages, repos personnalisés, séance en cours) et les collections `seances` et `repas`, fusionne
avec ce qui est déjà local — l'union par identifiant, jamais un écrasement — puis écrit les
différences à chaque changement, groupées après 400 ms. `visibilitychange`, `pagehide` et `blur`
déclenchent l'écriture immédiatement : c'est là qu'une séance se perdait. Si la photo d'un repas
fait dépasser le quota, le repas est réenregistré sans elle plutôt que perdu.

Sans base disponible, l'app bascule en mode local et **le dit** : bandeau dans Séance, Progrès et
Réglages. Une écriture `localStorage` qui échoue n'est plus avalée en silence — elle déclenche un
avertissement rouge, parce qu'une sauvegarde qui ment est pire que pas de sauvegarde.

## Bon à savoir

- L'export JSON de l'onglet Progrès reste la copie à garder chez soi, surtout en mode local.
- Le bip de fin de repos utilise l’API Web Audio et démarre au premier appui ; la vibration
  dépend du navigateur (surtout Android).
- Les valeurs nutritionnelles de la base alimentaire sont des moyennes arrondies pour 100 g.
