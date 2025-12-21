// server/controllers/chatController.js
import axios from "axios";
import dotenv from "dotenv";
dotenv.config();

export const handleChat = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || message.trim() === "") {
      return res.status(400).json({ error: "Message is required." });
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "groq/compound-mini",  // ⭐ Use any Groq model you want
        messages: [
          { role: "system", content: "You are an AI Career Guide." },
          { role: "user", content: message }
        ],
        max_tokens: 250
      },
      {
        headers: {
          "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const reply =
      response.data?.choices?.[0]?.message?.content ||
      "Sorry, I couldn't think of an answer.";

    return res.json({ reply });

  } catch (error) {
    console.error("Groq API Error:", error.response?.data || error.message);
    return res.status(500).json({
      error: "Failed to get response from AI. Please try again."
    });
  }
};
