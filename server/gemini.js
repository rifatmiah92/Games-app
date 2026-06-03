import { GoogleGenAI } from "@google/genai";
import { db } from "./db.js";

// Initialize Gemini client if API key is present
let aiClient = null;

const getAiClient = () => {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (key && key !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey: key,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
};

export const getGameRecommendations = async (userInput, chatHistory = []) => {
  const client = getAiClient();
  const availableGames = db.getGames().map(g => ({
    id: g.id,
    title: g.title,
    platform: g.platform,
    price: g.price,
    category: g.category
  }));

  const systemInstruction = `You are JAMKEY's Expert AI Gaming Assistant, embedded inside Jamkey Premium Gaming Marketplace.
Your job is to provide friendly, personalized, highly intelligent recommendations and chat support to gaming enthusiasts.

Here is the current catalog of purchasable games we have in stock directly on Jamkey:
${JSON.stringify(availableGames, null, 2)}

When the user asks for suggestions:
1. ALWAYS enthusiastically recommend at least 1 or 2 matching games from our catalog in-stock (provide the exact title and price).
2. You can also recommend other globally renowned games, comparing them.
3. Keep your response professional, engaging, structured in clean Markdown, and formatted beautifully.
4. Mention that they can click "Buy Now" or "Add to Cart" directly for the in-stock items.
5. Do not use generic filler words. Speak directly, like a pro gamer or veteran architect.`;

  if (!client) {
    // Elegant fallback simulation if API key is not configured yet
    console.warn("GEMINI_API_KEY is not configured or using placeholders. Simulating high-fidelity response.");
    return await simulateGamingAssistant(userInput, availableGames);
  }

  try {
    // Generate text content using gemini-3.5-flash as mandated in gemini-api skill guide
    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: [
        ...chatHistory.map(ch => ({
          role: ch.sender === 'user' ? 'user' : 'model',
          parts: [{ text: ch.text }]
        })),
        { role: "user", parts: [{ text: userInput }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
      }
    });

    return response.text || "I was unable to process your request. How else can I assist with your gaming list today?";
  } catch (error) {
    console.warn("[Gemini API Handshake] Service temporarily unavailable. Engaging high-fidelity offline suggestions matrix.");
    return await simulateGamingAssistant(userInput, availableGames);
  }
};

// High-fidelity fallback logic that simulates real gamer responses if Gemini key isn't provided or is busy
const simulateGamingAssistant = (query, catalog) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.toLowerCase();
      let suggestions = [];
      let headerTitle = "🎮 JAMKEY Apex Recommendation Engine";
      let additionalAdvice = "";

      // Smart Category Matching
      if (q.includes("action") || q.includes("shoot") || q.includes("cod") || q.includes("fps") || q.includes("war") || q.includes("spiderman") || q.includes("death")) {
        suggestions = catalog.filter(g => g.category === "Action");
        headerTitle = "💥 Direct Action Tactical Selection";
        additionalAdvice = "These Action licenses include instant steam key generation upon receipt. We suggest pairing with High-tick servers for peak latency.";
      } else if (q.includes("rpg") || q.includes("fantasy") || q.includes("story") || q.includes("mmo") || q.includes("skyrim") || q.includes("elden") || q.includes("witcher") || q.includes("cyberpunk")) {
        suggestions = catalog.filter(g => g.category === "RPG");
        headerTitle = "⚔️ Epic Campaign & RPG Selections";
        additionalAdvice = "Unrivaled narrative immersion. Make sure your local setup accommodates minimum SSD installations as specified in our Specs panel.";
      } else if (q.includes("racing") || q.includes("car") || q.includes("drive") || q.includes("moto") || q.includes("forza") || q.includes("speed")) {
        suggestions = catalog.filter(g => g.category === "Racing");
        headerTitle = "🏎️ Asphalt Kings & Racing Licenses";
        additionalAdvice = "Full support for direct force-feedback wheels. Fully matches global cross-play environments.";
      } else if (q.includes("sport") || q.includes("soccer") || q.includes("football") || q.includes("hoop") || q.includes("nba") || q.includes("f1")) {
        suggestions = catalog.filter(g => g.category === "Sports");
        headerTitle = "⚽ Pro Athlete Competitive Arena";
        additionalAdvice = "Perfect for couch multiplayer and online rank matchmaking slots.";
      } else if (q.includes("fight") || q.includes("mortal") || q.includes("tekken") || q.includes("street")) {
        suggestions = catalog.filter(g => g.category === "Fighting");
        headerTitle = "👊 Combat & Arcade Arena Showdowns";
        additionalAdvice = "Zero-frame input delay verified via Steam. Best played with dual arcade pads.";
      } else if (q.includes("simulation") || q.includes("truck") || q.includes("euro")) {
        suggestions = catalog.filter(g => g.category === "Simulation");
        headerTitle = "⚙️ High-Fidelity Simulation Matrices";
        additionalAdvice = "Indulge in absolute realism with optimized physics models.";
      } else if (q.includes("cheap") || q.includes("under 20") || q.includes("under $20") || q.includes("budget") || q.includes("low price")) {
        suggestions = catalog.filter(g => g.price < 20);
        headerTitle = "🏷️ Hot Budget Under-$20 Deals";
        additionalAdvice = "Incredible discount ratios. Save more while getting raw authentic product activations.";
      }

      // Platform specificity
      if (q.includes("playstation") || q.includes("ps5") || q.includes("sony")) {
        suggestions = suggestions.length > 0 ? suggestions.filter(g => g.platform === "PlayStation") : catalog.filter(g => g.platform === "PlayStation");
      } else if (q.includes("pc") || q.includes("steam") || q.includes("computer")) {
        suggestions = suggestions.length > 0 ? suggestions.filter(g => g.platform.includes("PC")) : catalog.filter(g => g.platform.includes("PC"));
      } else if (q.includes("xbox") || q.includes("one")) {
        suggestions = suggestions.length > 0 ? suggestions.filter(g => g.platform.includes("Xbox")) : catalog.filter(g => g.platform.includes("Xbox"));
      }

      // Ultimate Safe Fallback if empty array matched
      if (suggestions.length === 0) {
        suggestions = catalog.filter(g => g.rating >= 4.8).slice(0, 3); // High rated games
      }

      // Limit response length to prevent token overflow
      suggestions = suggestions.slice(0, 4);

      // Support / Guide queries
      let guideSection = "";
      if (q.includes("activate") || q.includes("how to") || q.includes("key") || q.includes("license") || q.includes("setup")) {
        guideSection = `
#### 🔑 Standard Key Activation Protocol:
1. Complete raw shopping cart checkout on Jamkey.
2. Visit **Profile > Orders** or check your registered email.
3. Fetch the secure 15-character digital alphanumeric license key.
4. Launch your respective launcher client (e.g. Steam, Xbox Live, PSN).
5. Click **Add a Game > Activate a Product on Launcher** and punch in your code.
`;
      }

      const responseMarkdown = `### ${headerTitle}

I have mapped your query "**${query}**" against our unified gaming catalog. Here are the premium matching recommendations available instantly on JAMKEY:

#### 🟢 Available in Jamkey Inventory:
${suggestions.map(s => `- **${s.title}** (${s.platform}) — Only **$${s.price}** _[Category: ${s.category}]_`).join('\n')}

${additionalAdvice ? `> 💡 **Veteran Tip:** ${additionalAdvice}\n` : ''}${guideSection}
---
#### 🌐 Global Recommendations to Compare:
- **Red Dead Redemption 2** ($24.99): Outstanding western masterpiece with high-end environmental density.
- **Elden Ring** ($44.99): Dark fantasy masterpiece built on challenging tactical combat.

*To activate your 20% Founder discount, punch in promo code **JAMKEYCEO** during checkout! You can directly click **Add to Cart** or **Buy Now** on our central dashboard to procure these licenses instantly.*`;

      resolve(responseMarkdown);
    }, 600);
  });
};
