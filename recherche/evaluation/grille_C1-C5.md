# Grille d'évaluation intermédiaire (étape 5)

Critères utilisés pour évaluer les prototypes, dérivés des objectifs pédagogiques de l'étape 4 et des quatre dimensions issues de la problématisation.

| Critère | Description | Référence |
|---|---|---|
| C1 | Adéquation des énoncés au niveau A1 (lexique, syntaxe, longueur) | CECR (Conseil de l'Europe, 2021) |
| C2 | Cohérence scénaristique et multimodale entre la situation, le texte et l'image | — |
| C3 | Nature du feedback : correction explicite, reformulation (*recast*), explication métalinguistique, incitation à l'autocorrection… | Lyster et Ranta (1997) |
| C4 | Ton des échanges et absence de contenus stéréotypés | UNESCO (2024) |
| C5 | Présence des fonctionnalités demandées (choix de la situation, téléchargement de la conversation) | Prompt du premier prototype |

## Observations

### Prototype 1 (`prototype1_fig2.png`) – trois sessions de test

- **C1** : énoncés simples, adaptés au niveau A1.
- **C2** : images sans rapport avec les situations (café illustré par un chemin forestier, marché par un paysage de montagne, « faire connaissance » par un ciel d'orage).
- **C3** : nature du feedback variable : simple validation (« Très bien ! C'est correct. ») ou correction explicite avec une longue explication métalinguistique (article partitif).
- **C4** : aucun contenu stéréotypé observé, mais aucune instruction préventive dans le prompt.
- **C5** : choix de situation et téléchargement de la conversation présents.

### Prototype 2 (`prototype2_fig3.png`)

- **C2** : images remplacées par des émojis lors de la reconstruction de l'application (et non par une contrainte du prompt).
- **C3** : le feedback respecte le format « Feedback A1: ».
- **C4** : le personnage se présente comme « le serveur » et emploie le vouvoiement. Le message d'ouverture (« Qu'est-ce que je vous sers ? ») est écrit dans `constants.ts` ; la réplique suivante (« Qu'est-ce que vous voulez ? ») est générée par le modèle, dont l'instruction (`server.ts`) ne contient pas de règle de tutoiement.
- **C5** : l'icône de téléchargement a disparu.
- Le second prototype a fait l'objet de trois sessions de test ; un seul échange est présenté dans l'article (Fig. 3).
