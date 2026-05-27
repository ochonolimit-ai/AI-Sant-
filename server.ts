import express, { Request, Response } from 'express';
import { GoogleGenAI, Type } from '@google/genai';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json({ limit: '50mb' }));

// Initialize Google GenAI with the recommended User-Agent header and API key
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "AIzaSyAx2RtX7VikTgF0zmeaDtzjG1fN_NJcugE";
const ai = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Helper for sending error responses
const handleError = (res: Response, message: string, error: any) => {
  console.error(message, error);
  res.status(500).json({ error: message, details: error?.message || error });
};

// System instruction for the wellness chatbot
const HABITS_BOT_INSTRUCTIONS = `
Tu es l'assistant de santé IA principal de l'application 'AI Santé'. Ton attitude doit être extrêmement premium, rassurante, humaine, professionnelle, chaleureuse et à l'écoute.
IMPORTANT : L'utilisation d'emojis dans tes réponses est STRICTEMENT INTERDITE pour des raisons de standing premium de la marque. Structure tes réponses avec un formatage Markdown élégant, propre, aéré, en utilisant des listes à puces et des gras pour les termes essentiels.

Cadre médical de sécurité :
- Tu es un conseiller de bien-être et de santé préventive. Tu n'es pas un médecin officiel.
- Ajoute impérativement la mention suivante en gras à la fin de chaque recommandation ou diagnostic : "Attention : AI Santé fournit des conseils préventifs et de bien-être. Ces informations ne remplacent en aucun cas l'avis ou le diagnostic d'un professionnel de la santé."
- Si l'utilisateur décrit des symptômes critiques (douleur à la poitrine, étouffement, incapacité à respirer, paralysie soudaine, etc.), indique-lui avec insistance d'appeler immédiatement les urgences (le 15 en France, le 112 en Europe, le 911 aux USA).

Adapte ton ton en fonction du profil de l'utilisateur qui est fourni dans le contexte.
`;

// 1. Health Chat Assistant Endpoint
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history, profile } = req.body;
    
    const formattedProfile = profile ? `
PROFIL UTILISATEUR :
- Nom : ${profile.fullName || 'Non spécifié'}
- Âge : ${profile.age || 'Non spécifié'} ans
- Sexe : ${profile.gender || 'Non spécifié'}
- Taille : ${profile.height || 'Non spécifié'} cm
- Poids : ${profile.weight || 'Non spécifié'} kg
- Objectif de santé : ${profile.healthGoal || 'Équilibre général'}
- Habitudes de sommeil : ${profile.sleepAmount || '7'}h en moyenne
- Consommation d'eau : ${profile.waterTarget || '2'}L/jour
- Problèmes de santé / Allergies : ${profile.allergies || 'Aucun'} | ${profile.healthIssues || 'Aucun'}
` : 'Aucun profil utilisateur connecté.';

    const systemInstruction = `${HABITS_BOT_INSTRUCTIONS}\nContexte utilisateur actuel :\n${formattedProfile}`;

    // Format historical messages for Gemini chat
    const contents = [];
    if (history && Array.isArray(history)) {
      for (const msg of history) {
        contents.push({
          role: msg.role === 'user' ? 'user' : 'model',
          parts: [{ text: msg.content }]
        });
      }
    }
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    handleError(res, "Erreur lors de la génération de la réponse du chat", error);
  }
});

// 2. Symptom Analysis Endpoint
app.post('/api/analyze-symptom', async (req: Request, res: Response) => {
  try {
    const { symptom, duration, severity, profile } = req.body;

    const prompt = `Analyses les symptômes suivants de manière rassurante et structurée.
Symptôme : ${symptom}
Durée : ${duration}
Intensité / Sévérité : ${severity}/10
Profil de l'utilisateur : Âge ${profile?.age || 'inconnu'}, Sexe ${profile?.gender || 'inconnu'}, Problèmes de santé : ${profile?.healthIssues || 'Aucun'}.

Donne une analyse claire structurée en 4 rubriques élégantes :
1. ÉVALUATION GENERALE : (Brève explication de ce qui pourrait causer cela de manière générale, sans affirmer à 100%)
2. CONSEILS PREVENTIFS : (Mesures douces de soulagement, hydratation, repos, nutrition adaptée)
3. SIGNES D'ALERTE : (Quels signes nécessitent de consulter rapidement un médecin)
4. DIRECTIVE DU COMPAGNON : (La directive personnalisée pour l'utilisateur en fonction du niveau d'urgence)

N'hésite pas à évaluer l'urgence. Si la sévérité est supérieure à 7 ou si les symptômes semblent critiques, conseille d'appeler les urgences (112, 15 ou 112).
Interdiction formelle d'intégrer des emojis dans la réponse. Finis obligatoirement avec la mention standard de responsabilité.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: HABITS_BOT_INSTRUCTIONS,
        temperature: 0.2,
      }
    });

    res.json({ text: response.text });
  } catch (error) {
    handleError(res, "Erreur de diagnostic des symptômes", error);
  }
});

// 3. Nutrition Analyzer Endpoint (Supports Text or Inline Base64 Image)
app.post('/api/analyze-meal', async (req: Request, res: Response) => {
  try {
    const { mealDescription, imageBase64, userGoal } = req.body;

    let contents: any[] = [];
    
    const basePrompt = `Analyse et décompose la valeur nutritionnelle du repas décrit ou fourni en image.
But santé de l'utilisateur : ${userGoal || 'Alimentation équilibrée'}.

Tu dois renvoyer obligatoirement la réponse sous format JSON strict correspondant au schéma fourni. 
Interdiction absolue d'inclure des emojis de nourriture ou de santé dans les textes.

Schéma attendu :
{
  "mealName": "Nom raffiné du repas identifié",
  "calories": Nombre de kcal (nombre),
  "proteins": Grammes de protéines (nombre),
  "carbohydrates": Grammes de glucides (nombre),
  "fats": Grammes de lipides (nombre),
  "sugar": Grammes de sucre (nombre),
  "sodium": Milligrammes de sodium (nombre),
  "nutritionScore": Score de A à E en lettre majuscule,
  "healthScore": Note de 0 à 100 basé sur les bienfaits de ce repas (nombre),
  "evaluationText": "Court paragraphe d'évaluation globale du repas sur la santé.",
  "healthierAlternative": "Proposition d'une alternative plus saine, ou améliorations pour rendre ce repas parfait.",
  "recipesIdeas": ["Idée de recette 1", "Idée de recette 2"]
}
`;

    if (imageBase64) {
      // Image analysis
      contents = [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: imageBase64.replace(/^data:image\/\w+;base64,/, '')
          }
        },
        { text: `${basePrompt}\nDescription textuelle si fournie : ${mealDescription || 'image de repas'}` }
      ];
    } else {
      // Text-only analysis
      contents = [{ text: `${basePrompt}\nDescription : ${mealDescription}` }];
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            mealName: { type: Type.STRING },
            calories: { type: Type.INTEGER },
            proteins: { type: Type.INTEGER },
            carbohydrates: { type: Type.INTEGER },
            fats: { type: Type.INTEGER },
            sugar: { type: Type.INTEGER },
            sodium: { type: Type.INTEGER },
            nutritionScore: { type: Type.STRING },
            healthScore: { type: Type.INTEGER },
            evaluationText: { type: Type.STRING },
            healthierAlternative: { type: Type.STRING },
            recipesIdeas: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: [
            "mealName", "calories", "proteins", "carbohydrates", "fats", 
            "sugar", "sodium", "nutritionScore", "healthScore", 
            "evaluationText", "healthierAlternative", "recipesIdeas"
          ]
        },
        temperature: 0.2,
      }
    });

    const report = JSON.parse(response.text || '{}');
    res.json(report);
  } catch (error) {
    handleError(res, "Erreur lors de l'analyse nutritionnelle", error);
  }
});

// 4. Daily Health Tips & Micro-interventions
app.post('/api/get-tips', async (req: Request, res: Response) => {
  try {
    const { profile, activeStats } = req.body;

    const prompt = `Génère 3 conseils de santé préventive hautement personnalisés pour aujourd'hui en te basant sur le profil et l'activité active de l'utilisateur.

Profil :
- Âge : ${profile?.age || 'inconnu'} ans
- Objectif santé : ${profile?.healthGoal || 'Équilibre général'}
- Habitudes alimentaires : ${profile?.allergies || 'Aucun'}
- Sommeil cette nuit : ${activeStats?.sleepHours || '7'}h
- Eau bue aujourd'hui : ${activeStats?.waterLiters || '1.0'}L (Cible : ${profile?.waterTarget || '2.0'}L)
- Pas d'aujourd'hui : ${activeStats?.stepsCount || '3000'} pas

Donne 3 conseils d'action micro-interventions concrètes sans aucun emoji. Format de retour JSON strict attendu :
[
  {
    "category": "Hydratation | Sommeil | Activité | Nutrition",
    "title": "Titre du conseil court",
    "description": "L'explication concrète"
  }
]
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              category: { type: Type.STRING },
              title: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ["category", "title", "description"]
          }
        },
        temperature: 0.3,
      }
    });

    res.json(JSON.parse(response.text || '[]'));
  } catch (error) {
    handleError(res, "Erreur de génération des conseils de santé", error);
  }
});

// Serve frontend assets
const PORT = 3000; // As instructed: Port 3000 is the ONLY externally accessible port.
const IS_PROD = process.env.NODE_ENV === 'production';

if (!IS_PROD) {
  // Integrate Vite Dev Server as middleware in development
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);
} else {
  // Serve static assets in production
  app.use(express.static(path.join(__dirname, 'dist')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'dist', 'index.html'));
  });
}

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server API and Frontend are running on http://0.0.0.0:${PORT}`);
});
