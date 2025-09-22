import FlashcardComponent from "../card/card";
import "./flashcardsgrid.css";

type CardData = {
  id: string;
  question: string;
  topic: string;
  answer?: string;
  learned?: boolean;
};

type CardGridProps = {
  items: CardData[];
  onMenuAction: (id: string, action: "edit" | "delete") => void;
};

export default function CardGrid({ items, onMenuAction }: CardGridProps) {
  if (!items.length) return null;

  return (
    <section className="cards">
      {items.map((card) => (
        <FlashcardComponent
          key={card.id}
          {...card}
          handleMenuAction={(action) => onMenuAction(card.id, action)}
        />
      ))}
    </section>
  );
}
