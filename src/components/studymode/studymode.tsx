import type { Flashcard } from "../../modules/flashcards/domain/flashcard";
import Progress from "../progressbar/progress";
import { Button } from "../button/button";
import "./studymode.css";
import FlashcardComponent from "../card/card";

export type StudyAction = "learned" | "revision";

type Props = {
  open: boolean;
  queue: Flashcard[];
  index: number;
  onAction: (a: StudyAction) => void;
  onShuffle?: () => void;
  onClose?: () => void;
};

export default function StudyModeModal({
  open,
  queue,
  index,
  onAction,
  onShuffle,
  onClose,
}: Props) {
  if (!open) return null;
  
  const total = queue.length;
  const current = queue[index];
  
  if (!total || !current) return null;

  return (
    <div className="smm-overlay" role="dialog" aria-modal="true">
      <div className="smm-overlay__backdrop" onClick={onClose} />
      <div className="smm-modal" onClick={(e) => e.stopPropagation()}>
        <div className="smm-progress-container">
          <Progress learned={index} total={total} />
          {index === 0 && total > 1 && onShuffle && (
            <Button variant="primary" className="smm-shuffle" onClick={onShuffle}>
              Shuffle
            </Button>
          )}
        </div>
        <div className="smm-card-host">
          <FlashcardComponent {...current} handleMenuAction={() => {}} />
        </div>

        <div className="smm-actions">
          <Button variant="primary" onClick={() => onAction("learned")}>
            ✓ Learned
          </Button>
          <Button variant="secondary" onClick={() => onAction("revision")}>
            ↻ Needs Revision
          </Button>
        </div>
        
      </div>
    </div>
  );
}