'use server';
import { chat, type ChatInput } from '@/ai/flows/chatbot-flow';

type Message = {
  role: 'user' | 'model';
  content: string;
};

type ChatState = {
  messages: Message[];
  error: string | null;
};

export async function sendMessage(prevState: ChatState, formData: FormData): Promise<ChatState> {
  const message = formData.get('message') as string;
  if (!message || message.trim().length === 0) {
    return { ...prevState, error: 'Please enter a message.' };
  }

  const userMessage: Message = { role: 'user', content: message };
  const currentMessages = [...prevState.messages, userMessage];

  const history = currentMessages.map(m => ({ role: m.role, content: m.content }));

  const chatInput: ChatInput = {
    message: message,
    history: history.slice(0, -1), // Send history without the current message
  };

  try {
    const result = await chat(chatInput);
    const modelMessage: Message = { role: 'model', content: result.reply };
    return { messages: [...currentMessages, modelMessage], error: null };
  } catch (e) {
    console.error(e);
    return {
      ...prevState,
      messages: currentMessages,
      error: 'Failed to get a response from Kiwi. Please try again.',
    };
  }
}
