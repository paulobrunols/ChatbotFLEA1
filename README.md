# ChatbotFLEA1 – Professeur Gustave

Agent conversationnel pour la pratique du français langue étrangère (FLE) au niveau A1, conçu dans le cadre d'une recherche-développement exploratoire sur l'articulation entre l'ingénierie pédagogique et l'ingénierie de prompt.

*Conversational agent for A1-level learners of French as a foreign language, built with Google AI Studio, and research materials (prompts, scenarios, CEFR descriptors, evaluation grid).*

## Présentation

L'apprenant choisit une situation de communication de la vie quotidienne (commander un café, acheter du pain, acheter un billet de train, faire des courses au marché) et dialogue avec un tuteur virtuel, le « Professeur Gustave ». Après chaque message, l'agent répond dans le cadre du jeu de rôle puis donne un *feedback* formatif court, qui commence par « Feedback A1: ».

Le dispositif a été conçu selon le modèle de recherche-développement de Guichon (2007), en deux prototypes successifs. Ce dépôt contient le prompt utilisé pour chacun des deux prototypes, les documents de la recherche et le code d'une version ultérieure de l'application, générée avec Google AI Studio.

## Contenu du dépôt

### Application (version ultérieure du second prototype)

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
| `prompts/prompt_prototype2.txt` | Prompt utilisé pour le second prototype (Tab. 3 de l'article) |
| `prompts/versions_de_travail/` | Une version de travail antérieure de ce prompt |
| `scenarios/scenarios.json` | Situations de communication des deux prototypes |
| `cecr/descripteurs_A1.csv` | Les 30 descripteurs A1 du CECR retenus (numéro, échelle, catégorie de situation) |
| `evaluation/grille_C1-C5.md` | Critères de l'évaluation intermédiaire et observations |
| `evaluation/*.png` | Captures d'écran des deux prototypes |

## Prompt du second prototype et code déposé

Le prompt utilisé pour le second prototype est celui du fichier `recherche/prompts/prompt_prototype2.txt`, reproduit dans l'article (Tab. 3). Il définit le rôle du « Professeur Gustave », le contexte du jeu de rôle (variables `${scenario.title_fr}`, `${scenario.description_fr}` et `${scenario.promptContext_fr}`), des règles de conversation (dont « NE JAMAIS utiliser de vouvoiement »), des règles de *feedback* formatif et le format de sortie attendu.

Le code de l'application déposé ici correspond à une version ultérieure, reconstruite par Google AI Studio. Son instruction, écrite dans `server.ts`, diffère du prompt testé : elle ne contient ni règle de registre (tutoiement ou vouvoiement) ni variable `promptContext_fr`, et le serveur prévoit un traitement de secours lorsque la mention « Feedback A1: » est absente. `server.ts` appelle successivement les modèles `gemini-3.8-flash`, `gemini-3.1-flash-lite` et `gemini-flash-latest` (si un appel échoue, le modèle suivant est essayé).

Dans les deux cas, les messages d'ouverture des situations sont écrits directement dans le code (par exemple : « Qu'est-ce que je vous sers ? ») et emploient le vouvoiement : ils ne sont pas générés par le modèle.

## Déroulement

- **Premier prototype** : généré dans Google AI Studio à partir du prompt du Tab. 2 et testé avec le modèle Gemini 2.5 Flash. Son code n'est pas disponible ; seuls son prompt et sa capture d'écran sont fournis.
- **Second prototype** : généré à partir d'une nouvelle demande, avec le prompt du Tab. 3, et testé avec le modèle Gemini 2.5 Flash, avec les paramètres par défaut.
- Chaque prototype a fait l'objet d'une session de test, menée par l'enseignant-concepteur, sans apprenants. Les dates et le déroulement détaillé sont décrits dans l'article (section 4).
- **Descripteurs du CECR** : les descripteurs A1 ont été identifiés avec Qwen3.7-Plus à partir de la base *CEFR Descriptors (2020)* du Conseil de l'Europe, puis vérifiés manuellement.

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
