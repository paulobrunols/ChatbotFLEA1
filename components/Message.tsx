
import React from 'react';
import { Message, MessageAuthor } from '../types';
import { CheckCircleIcon } from './IconComponents';

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isStudent = message.author === MessageAuthor.STUDENT;

  const studentAvatar = (
    <div className="w-10 h-10 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center font-bold text-lg">
      É
    </div>
  );
  const tutorAvatar = (
    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-700 flex items-center justify-center font-bold text-lg">
      G
    </div>
  );

  return (
    <div className={`flex items-start gap-3 my-4 ${isStudent ? 'justify-end' : 'justify-start'}`}>
      {!isStudent && tutorAvatar}
      <div
        className={`max-w-md p-4 rounded-2xl ${
          isStudent ? 'bg-sky-600 text-white rounded-br-none' : 'bg-white text-slate-800 rounded-bl-none shadow'
        }`}
      >
        <p>{message.conversation}</p>
      </div>
      {isStudent && studentAvatar}
    </div>
  );
};

interface FeedbackBubbleProps {
  feedback: string;
}

export const FeedbackBubble: React.FC<FeedbackBubbleProps> = ({ feedback }) => {
    const feedbackText = feedback.replace(/^(?:\*\*)?Feedback\s*A1(?:\*\*)?:\s*/i, '').trim();
    return (
        <div className="flex justify-start items-start gap-3 my-2 ml-12">
             <div className="flex-shrink-0 pt-1 text-green-500">
                <CheckCircleIcon />
             </div>
            <div className="bg-green-50 border-l-4 border-green-400 p-3 rounded-lg w-full">
                <p className="font-semibold text-green-800">Feedback A1</p>
                <p className="text-green-700">{feedbackText}</p>
            </div>
        </div>
    )
}
