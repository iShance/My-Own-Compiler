import { GoogleGenAI } from "@google/genai";
import { Language } from '../types';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getLanguageAlias = (language: Language): string => {
  switch (language) {
    case Language.CPP:
      return 'cpp';
    case Language.CSHARP:
      return 'csharp';
    case Language.PYTHON:
      return 'python';
    default:
      return 'text';
  }
};

export const runCode = async (language: Language, code: string, stdin: string): Promise<string> => {
  const languageAlias = getLanguageAlias(language);
  const prompt = `
    You are an expert ${language} compiler and runtime environment. 
    Your task is to compile and run the following code snippet with the provided standard input and return ONLY the standard output. 
    Do not provide any explanation, commentary, or extra formatting.
    If there is a compilation or runtime error, return the exact error message that a real compiler/interpreter would produce.
    If the code runs successfully but produces no output, return an empty string.

    Code:
    \`\`\`${languageAlias}
    ${code}
    \`\`\`

    Standard Input:
    \`\`\`
    ${stdin || 'No input provided.'}
    \`\`\`
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error executing code via Gemini API:", error);
    if (error instanceof Error) {
        return `An error occurred while running the code: ${error.message}`;
    }
    return "An unknown error occurred while running the code.";
  }
};