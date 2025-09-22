import { useEffect, useState, type FormEvent } from "react";
import "./cardformmodal.css";
import { TopicSelector } from "../selector/selector";
import { Button } from "../button/button";

type CardFormModalProps = {
  open: boolean;
  onClose: () => void;
  onSave: (data: { question: string; answer: string; topic: string }) => void;
  onDelete?: () => void;
  topics: string[];
  mode?: "create" | "edit";
  initial?: { question?: string; answer?: string; topic?: string };
};

export default function CardFormModal({
  open,
  onClose,
  onSave,
  onDelete,
  topics,
  mode = "create",
  initial,
}: CardFormModalProps) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [topic, setTopic] = useState(topics[0] ?? "Math");

  useEffect(() => {
    if (!open) return;
    setQuestion(initial?.question ?? "");
    setAnswer(initial?.answer ?? "");
    setTopic(initial?.topic ?? (topics[0] ?? "Math"));
  }, [open, initial, topics]);

  if (!open) return null;

  const title = mode === "edit" ? "Edit card" : "Create question";

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSave({ question: question.trim(), answer: answer.trim(), topic });
  }

  return (
    <div className="modal is-open" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog">
        <header className="modal__header">
          <h2 id="modal-title" className="modal__title">{title}</h2>
          <button type="button" className="modal__close" aria-label="Close" onClick={onClose}>×</button>
        </header>

        <form className="modal__form" onSubmit={handleSubmit}>
          <label className="modal__label" htmlFor="q">Question</label>
          <input
            id="q"
            className="modal__input"
            placeholder="What is…?"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <label className="modal__label" htmlFor="a">Answer</label>
          <textarea
            id="a"
            className="modal__textarea"
            placeholder="It is the…"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <label className="modal__label" htmlFor="t">Topic</label>
          <TopicSelector id="2" topics={topics} onChange={setTopic} value={topic}/>


          <div className="modal__actions">
            <Button
              variant="primary"
            >
              Save
            </Button>
            
            {mode === "edit" && (
              <Button
                variant="secondary"
                onClick={onDelete}
              >
                Delete
              </Button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
