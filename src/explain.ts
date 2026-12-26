import fs from "fs/promises";
import env from "./config.js";
import { GoogleGenAI } from "@google/genai";
import { ExplainOptions } from "./types.js";

const ai = new GoogleGenAI({
  apiKey: env.apiKey,
});

export const explainFile = async ({filePath}: ExplainOptions) => {
  const content = await fs.readFile(filePath, "utf-8");
  const prompt = `Explain this file in detail.
  Mention:
    1. Puropose of the file.
    2. Main functionality of the file. 
    3. key features of the file.
    4. Improvements can be made.
    5. Summary of the file.
  content of the file: ${content}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
    });

    return response.text;
  } catch (error) {
    const errMsg = error instanceof Error ? error.message : String(error);
    console.error(
      `Unable to generate explaination for ${filePath} due to ${errMsg}.`,
    );
  }
};
