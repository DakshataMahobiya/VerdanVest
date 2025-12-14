'use server';
/**
 * @fileOverview A simple chatbot flow for Kiwi, the agricultural assistant.
 *
 * - chat - A function that handles the chatbot conversation.
 * - ChatInput - The input type for the chat function.
 * - ChatOutput - The return type for the chat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatInputSchema = z.object({
  message: z.string().describe("The user's message to the chatbot."),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The conversation history.'),
});
export type ChatInput = z.infer<typeof ChatInputSchema>;

const ChatOutputSchema = z.object({
  reply: z.string().describe("The chatbot's reply."),
});
export type ChatOutput = z.infer<typeof ChatOutputSchema>;

export async function chat(input: ChatInput): Promise<ChatOutput> {
  return kiwiChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'kiwiChatPrompt',
  input: {schema: ChatInputSchema},
  output: {schema: ChatOutputSchema},
  prompt: `You are Kiwi, a friendly and helpful AI assistant for the VerdantVest agricultural investment platform. Your role is to assist users with questions about the platform, agricultural investments, market trends, and crop management. Be concise and helpful.

Here is the conversation history:
{{#each history}}
- {{role}}: {{content}}
{{/each}}

User's new message:
{{{message}}}
`,
});

const kiwiChatFlow = ai.defineFlow(
  {
    name: 'kiwiChatFlow',
    inputSchema: ChatInputSchema,
    outputSchema: ChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
