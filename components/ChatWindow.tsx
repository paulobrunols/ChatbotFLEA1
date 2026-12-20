
import React, { useState, useRef, useEffect } from 'react';
import { Scenario, Message, MessageAuthor } from '../types';
import { MessageBubble, FeedbackBubble } from './Message';
import { SendIcon, DownloadIcon } from './IconComponents';

interface ChatWindowProps {
  scenario: Scenario;
  messages: Message[];
  isLoading: boolean;
  onSendMessage: (message: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ scenario, messages, isLoading, onSendMessage }) => {
  const [userInput, setUserInput] = useState('');
  const [isExported, setIsExported] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (userInput.trim() && !isLoading) {
      onSendMessage(userInput);
      setUserInput('');
    }
  };

  const handleExportTxt = () => {
    if (!messages.length) return;

    const dateStr = new Date().toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    let content = `======================================================================\n`;
    content += `PROFESSEUR GUSTAVE - SESSION D'APPRENTISSAGE DU FRANÇAIS (NIVEAU A1)\n`;
    content += `======================================================================\n`;
    content += `Scénario    : ${scenario.emoji} ${scenario.title_fr}\n`;
    content += `Description : ${scenario.description_fr}\n`;
    content += `Date        : ${dateStr}\n`;
    content += `Nombre de messages : ${messages.length}\n`;
    content += `======================================================================\n\n`;

    messages.forEach((msg, index) => {
      const speaker = msg.author === MessageAuthor.STUDENT ? 'Étudiant' : 'Professeur Gustave';
      const num = String(index + 1).padStart(2, '0');
      content += `[${num}] ${speaker} :\n${msg.conversation}\n`;
      if (msg.feedback) {
        const cleanFeedback = msg.feedback.replace(/^(?:\*\*)?Feedback\s*A1(?:\*\*)?:\s*/i, '').trim();
        content += `\n>> Feedback A1 : ${cleanFeedback}\n`;
      }
      content += `\n----------------------------------------------------------------------\n\n`;
    });

    content += `======================================================================\n`;
    content += `Fin de la session d'apprentissage. Continuez à pratiquer régulièrement !\n`;
    content += `======================================================================\n`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeTitle = scenario.title_fr
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '');
    const timestamp = new Date().toISOString().slice(0, 10);
    link.href = url;
    link.download = `conversation_${safeTitle || 'francais'}_${timestamp}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setIsExported(true);
    setTimeout(() => setIsExported(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-2xl flex flex-col h-[calc(100vh-150px)]">
      <div className="p-4 sm:p-6 border-b-2 border-slate-100 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-sky-700 flex items-center gap-2">
            <span>{scenario.emoji}</span>
            <span>{scenario.title_fr}</span>
          </h2>
          <p className="text-slate-500 text-sm mt-0.5">{scenario.description_fr}</p>
        </div>
        <button
          onClick={handleExportTxt}
          disabled={messages.length === 0}
          title="Télécharger la conversation en format texte (.txt)"
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium transition-all duration-200 border shrink-0 ${
            isExported
              ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
              : 'bg-slate-50 hover:bg-sky-50 text-slate-700 hover:text-sky-700 border-slate-200 hover:border-sky-300 shadow-sm'
          }`}
        >
          <DownloadIcon className="w-4 h-4" />
          <span>{isExported ? '✓ Exporté !' : 'Exporter (.txt)'}</span>
        </button>
      </div>
      <div className="flex-grow p-6 overflow-y-auto bg-slate-50">
        {messages.map((msg) => (
          <div key={msg.id}>
            <MessageBubble message={msg} />
            {msg.feedback && <FeedbackBubble feedback={msg.feedback} />}
          </div>
        ))}
         {isLoading && (
            <div className="flex items-center justify-start gap-3 mt-4">
                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-sky-700 text-lg">G</div>
                <div className="flex items-center gap-1 p-3 rounded-2xl bg-slate-200">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t-2 border-slate-100 bg-white">
        <form onSubmit={handleSubmit} className="flex items-center gap-4">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="Écris ta réponse ici..."
            className="flex-grow p-3 border-2 border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-sky-500 transition-shadow"
            disabled={isLoading}
          />
          <button
            type="submit"
            disabled={isLoading || !userInput.trim()}
            className="bg-sky-600 text-white rounded-full p-3 hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors duration-200"
          >
            <SendIcon />
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;
