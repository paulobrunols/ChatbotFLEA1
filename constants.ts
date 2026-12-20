
import { Scenario } from './types';

export const SCENARIOS: Scenario[] = [
  {
    id: 'cafe_order',
    title_fr: 'Commander un café',
    description_fr: 'Tu es dans un café à Paris. Tu veux commander un café et une pâtisserie.',
    start_message_fr: 'Bonjour ! Je suis le serveur. Qu\'est-ce que je vous sers ?',
    emoji: '☕',
  },
  {
    id: 'bakery_purchase',
    title_fr: 'À la boulangerie',
    description_fr: 'Tu entres dans une boulangerie pour acheter du pain frais pour le petit-déjeuner.',
    start_message_fr: 'Bonjour monsieur/madame ! Bienvenue. Comment puis-je vous aider ?',
    emoji: '🥖',
  },
  {
    id: 'train_ticket',
    title_fr: 'Acheter un billet de train',
    description_fr: 'Tu es à la gare et tu dois acheter un billet pour aller à Lyon.',
    start_message_fr: 'Bonjour. Bienvenue au guichet. Pour quelle destination ?',
    emoji: '🚆',
  },
  {
    id: 'market_shopping',
    title_fr: 'Au marché',
    description_fr: 'Tu fais des courses au marché. Tu as besoin de fruits et de légumes.',
    start_message_fr: 'Bonjour ! Regardez mes beaux fruits ! Que désirez-vous aujourd\'hui ?',
    emoji: '🍎',
  },
];
