export type TopicKey = "math" | "history" | "programming" | "other";

export type Flashcard = {
  id: string;
  question: string;
  answer: string;
  topic: TopicKey;
  learned: boolean;
  createdAt: number;
};

export const TOPICS: Record<TopicKey, { label: string; color: string }> = {
  math: { label: "Math", color: "#22c55e" },
  history: { label: "History", color: "#f59e0b" },
  programming: { label: "Programming", color: "#6366f1" },
  other: { label: "Other", color: "#64748b" },
};
