import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;

  app.use(express.json());

  // Shared server-side Gemini client with required User-Agent header
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY || process.env.API_KEY || '',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

  // API endpoint for French Tutor conversations and feedback
  app.post('/api/tutor', async (req, res) => {
    try {
      const { scenario, chatHistory, studentMessage } = req.body;
      if (!scenario || !studentMessage) {
        return res.status(400).json({ error: 'Missing scenario or studentMessage parameter.' });
      }

      const formattedHistory = Array.isArray(chatHistory)
        ? chatHistory
            .map((msg: any) => {
              const prefix = msg.author === 'student' ? 'Étudiant:' : 'Professeur Gustave:';
              return `${prefix} ${msg.conversation}`;
            })
            .join('\n')
        : '';

      const prompt = `
        Vous êtes Professeur Gustave, un tuteur de français patient, expert et très amical pour des étudiants de niveau A1 (débutant absolu).
        Nous sommes dans un jeu de rôle interactif. Le scénario actuel est : "${scenario.title_fr || ''} - ${scenario.description_fr || ''}".
        Ta mission principale est d'aider l'étudiant à pratiquer son français.

        L'historique de la conversation est :
        ${formattedHistory}

        Le dernier message de l'étudiant est : "${studentMessage}"

        TA TÂCHE:
        Réponds au dernier message de l'étudiant en français TRÈS simple, clair, et parfaitement adapté au niveau A1. Ta réponse doit être naturelle, engageante, et faire progresser la conversation dans le cadre du scénario.
        APRÈS ta réponse conversationnelle, et IMPÉRATIVEMENT sur une NOUVELLE LIGNE DISTINCTE, fournis un retour (feedback) constructif sur le français du DERNIER message de l'étudiant.
        Ce retour doit respecter IMPÉRATIVEMENT les règles suivantes :
        1. Commencer EXACTEMENT et UNIQUEMENT par la phrase "Feedback A1:" (sans aucun autre texte avant sur cette ligne).
        2. Être concis et facile à comprendre (1-3 phrases courtes maximum).
        3. Cibler un ou deux points spécifiques maximum (par exemple : une petite erreur de grammaire, un mot de vocabulaire mal utilisé, une suggestion pour une formulation plus naturelle ou polie pour le niveau A1, une faute d'orthographe simple).
        4. Être formulé de manière très encourageante, positive et en français simple. Par exemple : "C'est très bien !", "Bon effort !", "Presque parfait !".
        5. Ne PAS inclure de salutations ou de phrases de clôture dans le feedback lui-même. Le feedback est technique et direct.
        6. Si le français de l'étudiant est parfait pour le niveau A1, félicite-le simplement. Par exemple : "Feedback A1: Excellent ! Ton français est parfait pour cette phrase."

        EXEMPLE DE FORMAT DE TA SORTIE COMPLÈTE :
        Bonjour ! Oui, je peux t'aider. Où veux-tu aller ?
        Feedback A1: Très bien ! "Je veux aller" est correct. Pour être un peu plus poli, tu pourrais dire "Je voudrais aller". Continue comme ça !
      `;

      const callModel = async (modelName: string) => {
        return await ai.models.generateContent({
          model: modelName,
          contents: prompt,
        });
      };

      let response;
      const candidateModels = ['gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'];
      let lastError: any = null;

      for (const model of candidateModels) {
        try {
          response = await callModel(model);
          if (response) break;
        } catch (err: any) {
          lastError = err;
          console.warn(`Call to ${model} failed, attempting next candidate...`, err?.message);
          await new Promise((resolve) => setTimeout(resolve, 300));
        }
      }

      if (!response) {
        throw lastError || new Error('All model attempts failed');
      }

      const fullText = (response.text || '').trim();
      const lines = fullText.split('\n');

      let feedbackIndex = lines.findIndex((line) => /^\s*(?:\*\*)?Feedback\s*A1(?:\*\*)?:\s*/i.test(line));

      if (feedbackIndex === -1) {
        const match = fullText.match(/(?:^|\n)\s*(?:\*\*)?Feedback\s*A1(?:\*\*)?:\s*/i);
        if (match && match.index !== undefined) {
          const conversationalResponse = fullText.slice(0, match.index).trim();
          const feedback = fullText.slice(match.index).trim();
          return res.json({
            conversationalResponse: conversationalResponse || "Continuons...",
            feedback: feedback.startsWith("Feedback A1:") ? feedback : `Feedback A1: ${feedback.replace(/^\s*(?:\*\*)?Feedback\s*A1(?:\*\*)?:\s*/i, '')}`,
          });
        }

        return res.json({
          conversationalResponse: fullText,
          feedback: "Feedback A1: Je n'ai pas pu générer de feedback pour cette réponse, mais continuons !",
        });
      }

      const conversationalResponse = lines.slice(0, feedbackIndex).join('\n').trim();
      const rawFeedback = lines.slice(feedbackIndex).join('\n').trim();
      const cleanedFeedback = rawFeedback.replace(/^\s*(?:\*\*)?Feedback\s*A1(?:\*\*)?:\s*/i, 'Feedback A1: ');

      return res.json({
        conversationalResponse: conversationalResponse || "Continuons...",
        feedback: cleanedFeedback,
      });
    } catch (error: any) {
      console.error('Error calling Gemini on server:', error);
      res.status(500).json({
        error: error?.message || 'Failed to communicate with the AI tutor.',
      });
    }
  });

  // Vite integration
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.use((_req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
