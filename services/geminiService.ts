import { Scenario, Message } from '../types';

export const getTutorResponse = async (
  scenario: Scenario,
  chatHistory: Message[],
  studentMessage: string
): Promise<{ conversationalResponse: string; feedback: string }> => {
  try {
    const response = await fetch('/api/tutor', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        scenario,
        chatHistory: chatHistory.slice(0, -1),
        studentMessage,
      }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${response.status}`);
    }

    const data = await response.json();
    return {
      conversationalResponse: data.conversationalResponse || "Continuons...",
      feedback: data.feedback || "Feedback A1: Très bien ! Continue comme ça.",
    };
  } catch (error) {
    console.error("Error calling tutor API:", error);
    throw new Error("Failed to communicate with the AI tutor.");
  }
};
