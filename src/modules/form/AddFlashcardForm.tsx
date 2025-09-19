import { useState } from "react";
import "./AddFlashcardForm.css";
import type { AddFlashcard } from "../flashcards/application/AddFlashcard";
import type { TopicKey } from "../../types";

type Props = { addFlashcard: AddFlashcard };

export default function AddFlashcardForm({ addFlashcard }: Props) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [topic, setTopic] = useState<TopicKey>("programming");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!question.trim() || !answer.trim()) return;

    const { saved, db } = addFlashcard.execute({ question, answer, topic });

    console.log("Flashcard saved:", saved);
    console.log("DB now:", db);

    setQuestion("");
    setAnswer("");
    setTopic("programming");
  }

  return (
    <form className="card-form" onSubmit={onSubmit}>
      <h2 className="form-title">Add Flashcard</h2>

      <label className="field">
        <span>Question</span>
        <input
          required
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="What is a controlled component?"
        />
      </label>

      <label className="field">
        <span>Answer</span>
        <input
          required
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          placeholder="A component that..."
        />
      </label>

      <label className="field">
        <span>Topic</span>
        <select value={topic} onChange={(e) => setTopic(e.target.value as TopicKey)}>
          <option value="math">Math</option>
          <option value="history">History</option>
          <option value="programming">Programming</option>
          <option value="other">Other</option>
        </select>
      </label>

      <button className="btn" type="submit">Save</button>
    </form>
  );
}
