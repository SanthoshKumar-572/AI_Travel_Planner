/**
 * Gemini AI Service for TripWise AI
 * Interfaces with Google Gemini REST API
 */

const {
  buildTripPlanPrompt,
  buildDayRegenerationPrompt,
  buildChatPrompt,
  generateCuratedTripPlan
} = require('./prompts/tripPrompts');

const callGeminiAPI = async (promptText) => {
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    console.warn('[Gemini AI] No valid API Key found in process.env. Using AI Rule Engine Fallback.');
    return null;
  }

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: {
          temperature: 0.7,
          responseMimeType: "application/json"
        }
      })
    });

    if (!response.ok) {
      console.warn(`[Gemini API Warning] HTTP ${response.status}. Using Rule Engine fallback.`);
      return null;
    }

    const data = await response.json();
    const candidateText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (candidateText) {
      return JSON.parse(candidateText);
    }
  } catch (err) {
    console.warn('[Gemini API Parsing Warning]', err.message);
  }
  return null;
};

/**
 * Generate AI Trip Plan
 */
const generateAITripPlan = async (requirements) => {
  const prompt = buildTripPlanPrompt(requirements);
  const aiData = await callGeminiAPI(prompt);
  if (aiData && aiData.summary && aiData.itinerary) {
    return aiData;
  }
  
  // Fallback to high-quality curated data engine
  return generateCuratedTripPlan(requirements);
};

/**
 * Single Day Regeneration via AI
 */
const regenerateSingleDay = async (trip, dayNumber, instruction) => {
  const prompt = buildDayRegenerationPrompt(trip, dayNumber, instruction);
  const aiDay = await callGeminiAPI(prompt);
  if (aiDay && aiDay.activities) {
    return aiDay;
  }

  // Fallback custom day generator
  return {
    dayNumber: Number(dayNumber),
    title: `Day ${dayNumber}: Customized (${instruction})`,
    activities: [
      { time: '09:30 AM', title: `Relaxed Morning (${instruction})`, location: `${trip.destination} Center`, description: `Custom activity tailored to: ${instruction}`, cost: 200, duration: '2 hrs', category: 'Activities' },
      { time: '01:00 PM', title: 'Local Special Lunch', location: 'Bistro Spot', description: 'Savor seasonal flavors.', cost: 500, duration: '1.5 hrs', category: 'Food' },
      { time: '04:00 PM', title: 'Afternoon Discovery', location: 'Panoramic Viewpoint', description: 'Enjoy scenic views away from busy crowds.', cost: 150, duration: '2 hrs', category: 'Sightseeing' }
    ]
  };
};

/**
 * AI Travel Assistant Conversational Response
 */
const generateAIChatResponse = async (trip, userQuestion) => {
  const prompt = buildChatPrompt(trip, userQuestion);

  const res = await callGeminiAPI(prompt);
  if (res && res.reply) {
    return res.reply;
  }

  // Human conversational fallbacks
  const lowerQ = userQuestion.toLowerCase();
  if (lowerQ.includes('eat') || lowerQ.includes('food') || lowerQ.includes('restaurant')) {
    return `Since you're staying near ${trip?.destination || 'the town center'}, I'd recommend having dinner at the seaside grill tonight. The local fresh food is fantastic and it fits well within your budget!`;
  }
  if (lowerQ.includes('rain') || lowerQ.includes('weather')) {
    return `The forecast looks mostly clear with warm afternoon sunshine. If a brief shower pops up, taking shelter in a courtyard café or museum is a great way to relax!`;
  }
  return `I've checked your itinerary for ${trip?.destination || 'your destination'}. Everything is on track for a great day—feel free to adjust your activities whenever you want more downtime!`;
};

module.exports = {
  generateAITripPlan,
  regenerateSingleDay,
  generateAIChatResponse
};
