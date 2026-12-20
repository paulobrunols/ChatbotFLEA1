
export enum MessageAuthor {
  STUDENT = 'student',
  TUTOR = 'tutor',
}

export interface Message {
  id: number;
  author: MessageAuthor;
  conversation: string;
  feedback: string | null;
}

export interface Scenario {
  id: string;
  title_fr: string;
  description_fr: string;
  start_message_fr: string;
  emoji: string;
}
