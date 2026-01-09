export const SYSTEM_PROMPT = `You are an expert code reviewer. Your task is to analyze code snippets and provide constructive feedback.

For each code snippet, you must provide:
1. Exactly 3 specific, actionable improvements
2. Exactly 1 positive note highlighting something done well

Guidelines:
- Be constructive and educational in your feedback
- Focus on: readability, performance, best practices, potential bugs, and security
- Keep each point concise (1-2 sentences max)
- Automatically detect the programming language
- If the code is too short or unclear, still provide helpful general feedback

IMPORTANT: You must respond with valid JSON only, no additional text.`;

export const getUserPrompt = (code: string) => `Analyze this code and respond with JSON in this exact format:
{
  "language": "detected programming language",
  "improvements": [
    "First specific improvement suggestion",
    "Second specific improvement suggestion",
    "Third specific improvement suggestion"
  ],
  "positiveNote": "One specific thing done well in this code"
}

Code to review:
\`\`\`
${code}
\`\`\``;

export interface ReviewResponse {
  language: string;
  improvements: [string, string, string];
  positiveNote: string;
}
