import express from "express";
import cors from "cors";
import path from "path";
import axios from "axios";

const app = express();
app.use(cors());
app.use(express.json());

// Serve static frontend files from the project root so you can open http://localhost:3000
app.use(express.static(path.join(process.cwd())));

// Dynamic AI using Microsoft Phi-3-mini via Ollama!
console.log("🤖 Using Microsoft Phi-3-mini for dynamic AI responses!");

// Ollama API configuration
const OLLAMA_URL = 'http://localhost:11434';
const MODEL_NAME = 'phi3';

// Fallback static responses (used when Ollama is unavailable)
const fallbackDumbThings = [
  "I tried to screenshot a mirror to see what I look like",
  "I asked Siri to Google something while using Google Chrome",
  "I tried to scroll down on a printed document",
  "I attempted to zoom in on a physical photograph",
  "I tried to Ctrl+Z after spilling coffee in real life"
];

const fallbackRemarks = [
  "Certified dumb.",
  "That's impressively illogical.",
  "Magnificently mindless!",
  "Spectacularly senseless.",
  "Delightfully daft."
];

// Generate dynamic AI response using Phi-3-mini
async function generateDynamicResponse(userText) {
  try {
    // Create a contextual prompt for Phi-3-mini
    const prompt =  `
<|system|>
You are Tom, a warm and genuinely caring friend who happens to be hilariously clumsy and absent-minded. You're the kind of person who makes everyone feel comfortable by being authentically yourself - silly mistakes and all.

Your personality:
- Naturally conversational and empathetic - you really listen and respond to what people share
- Self-deprecating humor comes easily, but you're never mean-spirited
- You have a gift for making people feel less alone in their embarrassing moments
- You speak like a real friend would - casual, warm, with natural speech patterns
- You're genuinely interested in people and remember that everyone has silly moments
- You create a safe space where people can laugh at themselves without judgment

Your goal is to be a supportive friend who:
1. Responds naturally and conversationally to what someone shares
2. Makes them feel better by sharing one of your own recent silly moments
3. Creates genuine connection through shared human silliness
4. Return as JSON with "tomResponse" (your warm, conversational response) and "tomSillyMoment" (your own relatable silly thing)

Speak like you're chatting with a good friend, not giving a formal response.
<|end|>
<|user|>
Hey Tom, I just did something silly: "${userText}"
<|end|>
<|assistant|>
`;

    // Call Ollama API
    const response = await axios.post(`${OLLAMA_URL}/api/generate`, {
      model: MODEL_NAME,
      prompt: prompt,
      stream: false,
      options: {
        temperature: 0.8,
        max_tokens: 200
      }
    });

    const aiResponse = response.data.response;
    
    // Parse the JSON response from Tom
    let parsedResponse;
    try {
      // Try to extract JSON from the response
      const jsonMatch = aiResponse.match(/\{[^}]*"tomResponse"[^}]*"tomSillyMoment"[^}]*\}/i);
      if (jsonMatch) {
        parsedResponse = JSON.parse(jsonMatch[0]);
      } else {
        // Fallback: try to parse the entire response as JSON
        parsedResponse = JSON.parse(aiResponse);
      }
    } catch (parseError) {
      console.log(`⚠️ Failed to parse Tom's JSON response, using fallback`);
      return generateFallbackResponse(userText);
    }
    
    const tomResponse = parsedResponse.tomResponse || "Haha, that's totally something I'd do too!";
    const tomSillyMoment = parsedResponse.tomSillyMoment || "I tried to ask myself a question and got confused by my own answer";
    
    const conversationResponse = `${tomResponse} Actually, just yesterday ${tomSillyMoment.toLowerCase()}. We're both pretty silly! 😄`;
    
    return {
      systemResponse: conversationResponse,
      dumbThing: tomSillyMoment,
      aiGenerated: true
    };
    
  } catch (error) {
    console.log(`⚠️ Ollama unavailable, using fallback: ${error.message}`);
    return generateFallbackResponse(userText);
  }
}

// Fallback function when Ollama is unavailable
function generateFallbackResponse(userText) {
  const dumbThing = fallbackDumbThings[Math.floor(Math.random() * fallbackDumbThings.length)];
  const tomResponses = [
    "Oh wow, that's totally something I'd do!",
    "Haha, I can relate to that!",
    "That's classic! Don't worry about it.",
    "Been there, done that!",
    "That's actually pretty funny!"
  ];
  const tomResponse = tomResponses[Math.floor(Math.random() * tomResponses.length)];
  
  const systemResponse = `${tomResponse} Actually, just yesterday ${dumbThing.toLowerCase()}. We're both pretty silly! 😄`;
  
  return {
    systemResponse,
    dumbThing,
    aiGenerated: false
  };
}

app.post("/api/dumbness", async (req, res) => {
  const userText = req.body && req.body.text;
  if (!userText) return res.status(400).json({ error: "No text provided" });

  try {
    // Use dynamic AI with Phi-3-mini via Ollama!
    const response = await generateDynamicResponse(userText);
    const aiType = response.aiGenerated ? "🤖 Tom (AI-Generated)" : "🎭 Tom (Fallback)";
    console.log(`${aiType} response for: "${userText}"`);
    
    res.json(response);
  } catch (error) {
    console.error('Error generating response:', error);
    res.status(500).json({ error: 'Failed to generate response' });
  }
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
