import { GoogleGenAI, Type } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function generateQuiz(topicContent: string, difficulty: string, type: string, count: number) {
  const prompt = `Generate a quiz based ONLY on the provided text.
The quiz MUST be in English.
Difficulty: ${difficulty}
Question Type: ${type} (If 'Both', mix Multiple Choice and True/False)
Number of Questions: ${count}

Text:
${topicContent}
`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          questions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                type: { type: Type.STRING, description: "'mcq' or 'tf'" },
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Array of 4 options for MCQ. Empty for TF."
                },
                correctAnswer: { type: Type.STRING, description: "The exact correct option string for MCQ, or 'True'/'False' for TF." },
                explanation: { type: Type.STRING }
              },
              required: ["type", "question", "correctAnswer", "explanation"]
            }
          }
        },
        required: ["questions"]
      }
    }
  });

  return JSON.parse(response.text || '{"questions": []}');
}
