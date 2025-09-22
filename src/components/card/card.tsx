import { useRef, useState } from "react";
import "./card.css";

type FlashcardProps = {
    id: string;
    question: string;
    topic: string;
    answer?: string;
    learned?: boolean;
    handleMenuAction: (action: 'edit' | 'delete') => void;
    readonly?: boolean;
}

export default function FlashcardComponent({ id, question, topic, answer, handleMenuAction, learned, readonly=false }: FlashcardProps){

    const [flipped, setFlipped] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    
    const handleMenuClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (readonly) return;    
    setMenuOpen(!menuOpen);
  };

  const handleFlip = () => {
    if (!readonly) setFlipped((v) => !v);
  };

    return (
        <div 
            className="card"
            key={id} 
        >
            <div className={`card__3d ${flipped ? 'is-flipped': ""}`}>
                <div className="card__face card__face--front" onClick={() => setFlipped(!flipped)}>
                    <div className="card__row card__row--menu">
                        {!readonly && (<div className="menu-container" ref={menuRef}>
                            <button 
                                className="card__menu" 
                                type="button" 
                                aria-label="Card options"
                                onClick={handleMenuClick}
                            >
                                <svg width="4" height="16" viewBox="0 0 4 16" fill="currentColor">
                                    <circle cx="2" cy="2" r="2"/>
                                    <circle cx="2" cy="8" r="2"/>
                                    <circle cx="2" cy="14" r="2"/>
                                </svg>
                            </button>
                            {menuOpen && !readonly && (
                                <div className="dropdown-menu">
                                    <button 
                                        className="dropdown-item"
                                        onClick={(e) => { e.stopPropagation(); handleMenuAction('edit'); }}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        className="dropdown-item"
                                        onClick={(e) => {e.stopPropagation(); handleMenuAction('delete'); }}
                                    >
                                        Delete
                                    </button>
                                </div>
                            )}
                        </div>)}
                    </div>

                    <div className="card__row card__row--title" onClick={() => setFlipped(!flipped)}>
                      <h3 className="card__title">
                          {question}
                      </h3>
                    </div>

                    <div className="card__row card__row--tag"  onClick={() => setFlipped(!flipped)}>
                      <div className="tag-container">
                        {!readonly && (learned ? <div className="learned-dot"></div> : <div className="unlearned-dot"></div>)}
                        <span className={`tag tag--${topic.toLowerCase()}`}>{topic}</span>
                      </div>
                    </div>
                </div>
                {!readonly && (
                  <div className="card__face card__face--back" onClick={handleFlip}>
                    <div className="card__row card__row--answer">
                      <p className="card__answer">{answer}</p>
                    </div>
                  </div>
                )}
            </div>
        </div>

    )
}