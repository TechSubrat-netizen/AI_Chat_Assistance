import dotenv from "dotenv";
dotenv.config();
import cors from 'cors'
import express from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";

const app = express();
app.use(express.json()); // for parsing JSON requests

app.use(cors());
// Initialize Gemini with API key
const genAI = new GoogleGenerativeAI(process.env.Gemini_AI_API_Key);

app.get("/", (req, res) => {
  res.send("Hello world");
});

app.post("/chat", async (req, res) => {
  try {
  
    const userMessage = req.body.message 
    if(userMessage){

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent(userMessage);

    res.status(200).json({ reply: result.response.text() });
    }
    else{
        res.status(400).json({message:"Message is required"})
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Starting the server
const port = process.env.PORT || 5000;
app.listen(port, "localhost", () => {
  console.log(`Server is running on http://localhost:${port}`);
});
