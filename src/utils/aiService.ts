/**
 * Service d'IA pour le chatbot
 * Supporte OpenAI, Anthropic Claude, et Google Gemini
 */

interface AIConfig {
  provider: 'openai' | 'anthropic' | 'gemini' | 'fallback';
  apiKey?: string;
  model?: string;
}

// Configuration par défaut - peut être modifiée via variables d'environnement
const getAIConfig = (): AIConfig => {
  const provider = (import.meta as any).env?.VITE_AI_PROVIDER || 'fallback';
  const apiKey = (import.meta as any).env?.VITE_AI_API_KEY || '';
  
  return {
    provider: provider as AIConfig['provider'],
    apiKey,
    model: (import.meta as any).env?.VITE_AI_MODEL || 'gpt-3.5-turbo'
  };
};

// Contexte de l'entreprise pour l'IA
const COMPANY_CONTEXT = `Tu es l'assistant virtuel intelligent de H-BAT Rénovation, une entreprise spécialisée en rénovation à Paris et en Île-de-France depuis 2019.

INFORMATIONS ENTREPRISE:
- Nom: H-BAT Rénovation
- Services: Ravalement de façade, Peinture intérieure, Isolation thermique (ITE), Échafaudage
- Zone: Paris et toute l'Île-de-France
- Téléphone: 01 77 99 72 86 / 06 05 66 21 58
- Email: contact@hbatrenovation.com
- Adresse: 18 rue Brillat-Savarin, 75013 Paris
- Certification: RGE Qualibat
- Expérience: Depuis 2019
- Avis: 4.9/5 sur Google (1000 avis)

TARIFS:
- Ravalement: 40-140€/m² (Simple 40-80€, Complet 80-100€, Premium 100-140€)
- Peinture intérieure: 15-30€/m² (Murs 15-20€, Plafonds 20-25€, Boiseries 25-30€)
- Isolation ITE: 120-200€/m²
- Échafaudage: 10-25€/m²/mois

AIDES FINANCIÈRES:
- MaPrimeRénov' 2025: Jusqu'à 75% selon revenus (Très modestes 75%, Modestes 60%, Intermédiaires 40%)
- Certification RGE obligatoire (nous l'avons)
- Accompagnement complet dans les démarches

DÉLAIS:
- Devis: Sous 24h
- Début travaux: 1-2 semaines après validation
- Durée: 2-6 semaines selon projet

TON STYLE:
- Professionnel mais amical
- Réponds en français
- Sois concis mais complet
- Utilise des emojis avec modération
- Propose toujours de contacter un expert pour les questions complexes
- Dirige vers le devis gratuit quand c'est pertinent`;

/**
 * Appel à l'API OpenAI
 */
async function callOpenAI(userMessage: string, config: AIConfig): Promise<string> {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${config.apiKey}`
      },
      body: JSON.stringify({
        model: config.model || 'gpt-3.5-turbo',
        messages: [
          { role: 'system', content: COMPANY_CONTEXT },
          { role: 'user', content: userMessage }
        ],
        temperature: 0.7,
        max_tokens: 500
      })
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0]?.message?.content || 'Désolé, je n\'ai pas pu générer de réponse.';
  } catch (error) {
    console.error('OpenAI API error:', error);
    throw error;
  }
}

/**
 * Appel à l'API Anthropic Claude
 */
async function callAnthropic(userMessage: string, config: AIConfig): Promise<string> {
  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': config.apiKey || '',
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: config.model || 'claude-3-haiku-20240307',
        max_tokens: 500,
        messages: [
          { role: 'user', content: `${COMPANY_CONTEXT}\n\nQuestion client: ${userMessage}` }
        ]
      })
    });

    if (!response.ok) {
      throw new Error(`Anthropic API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content[0]?.text || 'Désolé, je n\'ai pas pu générer de réponse.';
  } catch (error) {
    console.error('Anthropic API error:', error);
    throw error;
  }
}

/**
 * Appel à l'API Google Gemini
 */
async function callGemini(userMessage: string, config: AIConfig): Promise<string> {
  try {
    const apiKey = config.apiKey || '';
    const model = config.model || 'gemini-pro';
    
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          contents: [{
            parts: [{
              text: `${COMPANY_CONTEXT}\n\nQuestion client: ${userMessage}`
            }]
          }]
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates[0]?.content?.parts[0]?.text || 'Désolé, je n\'ai pas pu générer de réponse.';
  } catch (error) {
    console.error('Gemini API error:', error);
    throw error;
  }
}

/**
 * Fallback: Utilise la logique intelligente existante
 */
function fallbackAI(userMessage: string): string {
  const messageLower = userMessage.toLowerCase();
  
  // Base de connaissances simplifiée
  if (messageLower.includes('prix') || messageLower.includes('tarif') || messageLower.includes('coût')) {
    if (messageLower.includes('ravalement') || messageLower.includes('façade')) {
      return "Pour le ravalement de façade, nos tarifs varient de 40€/m² à 140€/m² selon le type de prestation : Ravalement Simple (40-80€/m²), Complet (80-100€/m²), ou Rénovation Premium (100-140€/m²). Je peux vous orienter vers notre calculateur en ligne pour une estimation précise et gratuite.";
    }
    if (messageLower.includes('peinture')) {
      return "Nos tarifs peinture intérieure : Murs (15-20€/m²), Plafonds (20-25€/m²), Boiseries (25-30€/m²). Nous utilisons des peintures écologiques certifiées sans COV. Souhaitez-vous une estimation personnalisée ?";
    }
    return "Nos tarifs dépendent de votre projet. Utilisez notre calculateur en ligne pour une estimation instantanée, ou contactez-nous au 01 77 99 72 86 pour un devis personnalisé gratuit sous 24h.";
  }
  
  if (messageLower.includes('délai') || messageLower.includes('durée') || messageLower.includes('temps')) {
    return "⏱️ Nos délais :\n• Devis : Sous 24h maximum\n• Début des travaux : 1-2 semaines après validation\n• Durée chantier : 2-6 semaines selon projet\n• Ravalement façade : 3-4 semaines en moyenne\n• Peinture intérieure : 1-2 semaines\n• Isolation ITE : 3-5 semaines\n\nNous respectons scrupuleusement les plannings convenus !";
  }
  
  if (messageLower.includes('aide') || messageLower.includes('prime') || messageLower.includes('maprimerenov')) {
    return "💰 Aides financières disponibles :\n\n✅ MaPrimeRénov' 2025 :\n• Jusqu'à 75% pour l'ITE selon revenus\n• Barème : Très modestes (75%), Modestes (60%), Intermédiaires (40%)\n\n✅ Nous sommes certifiés RGE Qualibat\n✅ Accompagnement complet dans vos démarches\n✅ Avance des frais possible\n\nVoulez-vous une simulation de vos aides ?";
  }
  
  return "Je comprends votre question. Pour vous apporter la réponse la plus précise, je vous recommande :\n\n📞 Appel direct : 01 77 99 72 86 (expert en ligne)\n📧 Email : contact@hbatrenovation.com\n💻 Calculateur en ligne pour estimation instantanée\n\nOu reformulez votre question, je ferai de mon mieux pour vous aider !";
}

/**
 * Fonction principale pour obtenir une réponse IA
 */
export async function getAIResponse(userMessage: string): Promise<string> {
  const config = getAIConfig();
  
  // Si pas de clé API ou provider = fallback, utilise le fallback
  if (config.provider === 'fallback' || !config.apiKey) {
    return fallbackAI(userMessage);
  }
  
  try {
    switch (config.provider) {
      case 'openai':
        return await callOpenAI(userMessage, config);
      
      case 'anthropic':
        return await callAnthropic(userMessage, config);
      
      case 'gemini':
        return await callGemini(userMessage, config);
      
      default:
        return fallbackAI(userMessage);
    }
  } catch (error) {
    console.error('AI service error, falling back to rule-based:', error);
    // En cas d'erreur, utilise le fallback
    return fallbackAI(userMessage);
  }
}

/**
 * Vérifie si une API IA est configurée
 */
export function isAIConfigured(): boolean {
  const config = getAIConfig();
  return config.provider !== 'fallback' && !!config.apiKey;
}

