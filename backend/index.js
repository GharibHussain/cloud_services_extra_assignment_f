import express from "express";
import cors from "cors";
import { db } from "./firebase.js";

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// GET messages
app.get("/api/messages", async (req, res) => {
  const snapshot = await db
    .collection("messages")
    .orderBy("createdAt", "desc")
    .limit(50)
    .get();

  const messages = snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  })).reverse();

  res.json(messages);
});

// POST message
app.post("/api/messages", async (req, res) => {
  const { author, text } = req.body;

  if (!author || !text) {
    return res.status(400).json({ error: "author and text required" });
  }

  const docRef = await db.collection("messages").add({
    author,
    text,
    createdAt: new Date()
  });

  const doc = await docRef.get();
  res.status(201).json({ id: doc.id, ...doc.data() });
});

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});