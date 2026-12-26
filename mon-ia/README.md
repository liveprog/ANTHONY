# Mon IA à éduquer

Une petite IA en français qui démarre sans rien savoir. On lui enseigne des phrases par sujet, on l'interroge, on corrige ses réponses, et elle retient.

## L'utiliser

Télécharge ce dossier et ouvre `index.html` dans un navigateur. Sa mémoire reste alors dans ce navigateur : le bouton « Copier la mémoire » permet de la sauvegarder ou de la transférer.

## Les fichiers

- `cerveau.js` : l'apprentissage et la recherche des réponses. Il ne contient aucune connaissance.
- `cours.js` : les cours prêts à suivre, dont un premier de 76 leçons de cybersécurité.
- `index.html` : la page (discussion, leçons, dessin du cerveau, lien avec Claude).

## Avec Claude

Ouverte sur claude.ai, la page peut demander à Claude de raisonner à partir des leçons apprises et d'écrire de nouveaux cours. Ouverte depuis ce dossier, elle fonctionne sans Claude.

## Ses limites

Seule, elle retrouve et relie ce qu'on lui a appris, sans raisonner. Le raisonnement vient de Claude, qui peut se tromper : relis avant de lui faire retenir une réponse.
