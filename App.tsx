
import React, { useState, useEffect, useCallback } from 'react';
import { Scenario, Message, MessageAuthor } from './types';
import { SCENARIOS } from './constants';
import { getTutorResponse } from './services/geminiService';
import ScenarioSelector from './components/ScenarioSelector';
import ChatWindow from './components/ChatWindow';
import { LogoIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [currentScenario, setCurrentScenario] = useState<Scenario | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleSelectScenario = useCallback((scenario: Scenario) => {
    setCurrentScenario(scenario);
    setMessages([
      {
        author: MessageAuthor.TUTOR,
        conversation: scenario.start_message_fr,
        feedback: null,
        id: Date.now(),
      },
    ]);
  }, []);

  const handleReset = () => {
    setCurrentScenario(null);
    setMessages([]);
    setIsLoading(false);
  };

  const handleSendMessage = async (userInput: string) => {
    if (!userInput.trim() || !currentScenario) return;

    const userMessage: Message = {
      author: MessageAuthor.STUDENT,
      conversation: userInput,
      feedback: null,
      id: Date.now(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const { conversationalResponse, feedback } = await getTutorResponse(
        currentScenario,
        [...messages, userMessage],
        userInput
      );

      const tutorMessage: Message = {
        author: MessageAuthor.TUTOR,
        conversation: conversationalResponse,
        feedback: feedback,
        id: Date.now() + 1,
      };
      setMessages((prev) => [...prev, tutorMessage]);
    } catch (error) {
      console.error("Failed to get response from Gemini:", error);
      const errorMessage: Message = {
        author: MessageAuthor.TUTOR,
        conversation: "Désolé, une erreur s'est produite. Veuillez réessayer.",
        feedback: "Feedback A1: Le système a rencontré un problème. Ce n'est pas de ta faute.",
        id: Date.now() + 1,
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-slate-100 text-slate-800">
      <header className="bg-white shadow-md p-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <LogoIcon />
            <h1 className="text-2xl font-bold text-sky-700">Professeur Gustave: French Tutor AI</h1>
        </div>
        {currentScenario && (
          <button
            onClick={handleReset}
            className="px-4 py-2 bg-slate-500 text-white rounded-lg hover:bg-slate-600 transition-colors duration-200"
          >
            Changer de scénario
          </button>
        )}
      </header>
      <main className="flex-grow p-4 md:p-8 overflow-y-auto">
        {!currentScenario ? (
          <ScenarioSelector scenarios={SCENARIOS} onSelectScenario={handleSelectScenario} />
        ) : (
          <ChatWindow
            scenario={currentScenario}
            messages={messages}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
          />
        )}
      </main>
    </div>
  );
};

export default App;
