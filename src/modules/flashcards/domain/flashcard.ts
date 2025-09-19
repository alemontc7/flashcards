export type TopicKey = "math" | "history" | "programming" | "other";

export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  topic: TopicKey;
  learned: boolean;
  createdAt: number;
}

export type NewFlashcardInput = {
  question: string;
  answer: string;
  topic: TopicKey;
};
