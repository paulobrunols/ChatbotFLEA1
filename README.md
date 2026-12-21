# ChatbotFLEA1 – Professeur Gustave

Agent conversationnel pour la pratique du français langue étrangère (FLE) au niveau A1, conçu dans le cadre d'une recherche-développement exploratoire sur l'articulation entre l'ingénierie pédagogique et l'ingénierie de prompt.

*Conversational agent for A1-level learners of French as a foreign language, built with Google AI Studio, and research materials (prompts, scenarios, CEFR descriptors, evaluation grid).*

## Présentation

L'apprenant choisit une situation de communication de la vie quotidienne (commander un café, acheter du pain, acheter un billet de train, faire des courses au marché) et dialogue avec un tuteur virtuel, le « Professeur Gustave ». Après chaque message, l'agent répond dans le cadre du jeu de rôle puis donne un *feedback* formatif court, qui commence par « Feedback A1: ».

Le dispositif a été conçu selon le modèle de recherche-développement de Guichon (2007), en deux prototypes successifs. Ce dépôt contient le code du second prototype, généré avec Google AI Studio, et les documents de la recherche.

## Contenu du dépôt

### Application (second prototype)

| Fichier | Rôle |
|---|---|
| `server.ts` | Serveur Express : construit l'instruction envoyée au modèle et appelle l'API Gemini |
| `constants.ts` | Les quatre situations de communication (titre, description, message d'ouverture, émoji) |
| `components/` | Interface : choix du scénario, fenêtre de conversation, affichage du *feedback* |
| `services/geminiService.ts` | Appel du serveur depuis l'interface |

### Matériel de recherche (`recherche/`)

| Fichier | Contenu |
|---|---|
| `prompts/prompt_prototype1.txt` | Prompt de génération de l'application du premier prototype (Tab. 2 de l'article) |
| `prompts/versions_de_travail/` | Deux versions de travail de l'instruction du second prototype, différentes de celle du prototype testé (voir ci-dessous) |
| `scenarios/scenarios.json` | Situations de communication des deux prototypes |
| `cecr/descripteurs_A1.csv` | Les 30 descripteurs A1 du CECR retenus (numéro, échelle, catégorie de situation) |
| `evaluation/grille_C1-C5.md` | Critères de l'évaluation intermédiaire et observations |
| `evaluation/*.png` | Captures d'écran des deux prototypes |

Le code du premier prototype n'est pas disponible ; seuls son prompt et sa capture d'écran sont fournis.

## Instruction envoyée au modèle

L'instruction réellement envoyée au modèle par le second prototype est celle qui est écrite dans `server.ts` ; c'est elle qui est reproduite dans l'article (Tab. 3). À chaque message de l'apprenant, le serveur l'assemble à partir d'un gabarit qui insère le titre et la description de la situation, l'historique de la conversation et le dernier message de l'apprenant.

Quelques caractéristiques à noter :

- l'instruction ne fixe pas de règle de registre (tutoiement ou vouvoiement) ;
- les messages d'ouverture des situations sont écrits directement dans `constants.ts` et emploient le vouvoiement (par exemple : « Qu'est-ce que je vous sers ? ») : ils ne sont pas générés par le modèle ;
- le serveur repère la mention « Feedback A1: » pour séparer la réponse du retour, et prévoit un traitement de secours lorsqu'elle est absente.

Le dossier `recherche/prompts/versions_de_travail/` contient deux versions de travail de cette instruction (avec une règle de tutoiement et une variable `promptContext_fr`), qui ne correspondent pas au code du prototype testé.

## Chronologie et modèles

- **Premier prototype** : généré dans Google AI Studio le 29 septembre 2025 et testé avec le modèle Gemini 2.5 Flash (trois sessions de test). Son code n'est pas disponible.
- **Second prototype** : généré le 16 octobre 2025 et testé avec le modèle Gemini 2.5 Flash, avec les paramètres par défaut (trois sessions de test).
- **Mise à jour du code** : depuis, Google AI Studio a mis à jour le code du second prototype déposé ici. `server.ts` appelle désormais successivement les modèles `gemini-3.8-flash`, `gemini-3.1-flash-lite` et `gemini-flash-latest` (si un appel échoue, le modèle suivant est essayé). L'instruction, les scénarios et l'interface sont restés inchangés.
- **Descripteurs du CECR** : l'identification systématique des descripteurs A1 avec Qwen3.7-Plus a été réalisée en juillet 2026, après la génération des prototypes, pour confronter a posteriori les situations retenues aux descripteurs du niveau A1 ; elle a ensuite été vérifiée manuellement.

## Exécuter l'application

Prérequis : Node.js.

1. Installer les dépendances : `npm install`
2. Copier `.env.example` en `.env` et y indiquer votre clé d'API Gemini (`GEMINI_API_KEY=...`). Le fichier `.env` est ignoré par Git : ne publiez jamais votre clé.
3. Lancer l'application : `npm run dev`, puis ouvrir http://localhost:3000

## Descripteurs du CECR

Le fichier `recherche/cecr/descripteurs_A1.csv` indique seulement le numéro, l'échelle et la catégorie de chaque descripteur. Leur texte est disponible dans la base officielle du Conseil de l'Europe :
https://www.coe.int/fr/web/common-european-framework-reference-languages/cefr-descriptors

## Limites

Il s'agit de prototypes issus d'une recherche exploratoire. Ils n'ont pas encore été testés auprès d'apprenants, et leurs effets sur l'apprentissage restent à vérifier.

## Citer ce dépôt

Référence de l'article à compléter après publication (*Revista Letras Raras*).
