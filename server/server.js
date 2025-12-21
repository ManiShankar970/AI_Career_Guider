// server/server.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import chatRoutes from "./routes/chatRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// ---------- CORS FIXED ----------
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"]
}));

app.use(express.json({ limit: "1mb" }));

// ---------- Chat Route ----------
app.use("/api/chat", chatRoutes);

// ---------- Health Check ----------
app.get("/api/health", (req, res) => {
  res.json({ ok: true, message: "Server is running" });
});

// ---------- Start Server ----------
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`🌐 Allowed Origin: ${process.env.CLIENT_ORIGIN}`);
});
