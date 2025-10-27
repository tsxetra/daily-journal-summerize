
import { GoogleGenAI, Type } from "@google/genai";
import { JournalSummary } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const journalSummarySchema = {
  type: Type.OBJECT,
  properties: {
    mood: {
      type: Type.STRING,
      description: "A single, concise phrase (2-4 words) describing the overall mood of the journal entry. Example: 'Cautiously Optimistic' or 'Reflective and Somber'."
    },
    themes: {
      type: Type.ARRAY,
      description: "An array of 2-4 key themes or topics discussed in the entry. Each theme should be a short phrase. Example: ['Upcoming project deadline', 'Conversation with a friend', 'Personal growth']",
      items: {
        type: Type.STRING
      }
    },
    affirmation: {
      type: Type.STRING,
      description: "A positive, uplifting, and personalized affirmation based on the entry's content, written in the first person. Example: 'I am capable of handling the challenges ahead and my feelings are valid.'"
    }
  },
  required: ["mood", "themes", "affirmation"]
};


export async function summarizeJournal(text: string): Promise<JournalSummary> {
  const prompt = `
    Analyze the following journal entry and provide a summary of its content.
    Based on the text, determine the overall mood, identify the key themes, and generate a positive affirmation for the writer.
    Return the analysis in a JSON object format.

    Journal Entry:
    ---
    ${text}
    ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: journalSummarySchema,
        temperature: 0.7,
      },
    });

    const jsonText = response.text.trim();
    const summaryData = JSON.parse(jsonText);
    
    // Basic validation
    if (!summaryData.mood || !Array.isArray(summaryData.themes) || !summaryData.affirmation) {
        throw new Error("Invalid data structure received from API.");
    }

    return summaryData as JournalSummary;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get summary from AI. Please check your journal entry and try again.");
  }
}
