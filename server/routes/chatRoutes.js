// server/routes/chatRoutes.js
import express from "express";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

if (!process.env.GROQ_API_KEY) {
  console.warn("Warning: GROQ_API_KEY not found in environment variables.");
}

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// SYSTEM PROMPT — New version (general career guidance AI)
const systemPrompt = `
You are an AI Career Guidance Assistant.

Your responsibilities:
- Answer ANY career-related question.
- Give clear, helpful explanations.
- Keep answers short, structured, and easy to follow.
- Suggest skills, courses, job roles, roadmaps, and opportunities.
- Avoid overly long paragraphs; keep responses compact.
- Do NOT ask clarifying questions unless necessary.
- Always maintain a friendly and motivating tone.
- do not represent the structure in tabular format always use bullet points or numbered lists wherever applicable. 
- At every response change your structural format to avoid repetition and keep the user engaged.
- Gather information for the past chat and use it to provide a more personalized response for user question is dependent on previous context.
- learn the user's preferences and goals from previous interactions and tailor your responses accordingly.
`;

// MAIN ROUTE
router.post("/", async (req, res) => {
  try {
    const userMessage = (req.body?.message || "").toString().trim();

    if (!userMessage) {
      return res.status(400).json({
        error: "Missing 'message' in request body."
      });
    }

    const response = await groq.chat.completions.create({
      model: "groq/compound-mini",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userMessage }
      ],
      max_tokens: 500,
      temperature: 0.2
    });

    const reply =
      response?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't generate a response. Please try again.";

    return res.json({ reply });

  } catch (error) {
    console.error("Groq API Error:", error?.response || error?.message || error);
    return res.status(500).json({ reply: "Groq API Error: " + (error?.message || "unknown") });
  }
});

export default router;
