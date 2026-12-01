import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});

export const generateResponse = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const response = await genAI.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

    // const result = await model.generateContent(prompt);
    console.log(response.candidates[0].content);
    
    return res.status(200).json({
      success: true,
      response: response.candidates[0].content,
    });
  } catch (error) {
    console.log(error);
    
    return res.status(500).json({
      success: false,
      error: error || "Something went wrong",
    });
  }
};
