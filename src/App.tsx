import { useEffect, useMemo, useState } from "react";
import ControlsBar from "./components/controlsbar/controlsbar";
import Header from "./components/header/header";
import Progress from "./components/progressbar/progress";
import CardGrid from "./components/flashcardsgrid/flashcardsgrid";
import Fab from "./components/fab/fab";
import CardFormModal from "./components/cardformmodal/cardformmodal";

import type { Flashcard, TopicKey } from "./modules/flashcards/domain/flashcard";
import { LocalStorageFlashcardRepository } from "./modules/flashcards/infrastructure/LocalStorageFlashcardRepository";
import { ListFlashcards } from "./modules/flashcards/application/ListFlashcards";
import { AddFlashcard } from "./modules/flashcards/application/AddFlashcard";
import { UpdateFlashcard } from "./modules/flashcards/application/UpdateFlashcard";
import { DeleteFlashcard } from "./modules/flashcards/application/DeleteFlashcards";
import StudyModeModal from "./components/studymode/studymode";

const repo = new LocalStorageFlashcardRepository();
const listFlashCards = new ListFlashcards(repo);
const addUC = new AddFlashcard(repo);
const updateUC = new UpdateFlashcard(repo);
const deleteFlashcard = new DeleteFlashcard(repo);
const TOPICS = ["All", "Math", "History", "Programming", "Other"];



export default function App() {
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [topic, setTopic] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [filteredCards, setFilteredCards] = useState<Flashcard[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalInitial, setModalInitial] = useState<{ question?: string; answer?: string; topic?: string }>();
  const [isStudyMode, setIsStudyMode] = useState(false);
  const [studyQueue, setStudyQueue] = useState<Flashcard[]>([]);
  const [studyIndex, setStudyIndex] = useState(0);

  useEffect(() => {
    const db = listFlashCards.execute();
    setCards(db);
    setFilteredCards(db);
  }, []);

  const handleTopicChange = (newTopic: string) => { 
    setTopic(newTopic); 
    let result = cards.filter(card => card.topic.toLowerCase() === newTopic.toLowerCase());
    newTopic === "All" ? setFilteredCards(cards) : setFilteredCards(result); 
  } 
  
  const handleSearch = () => { 
    let result = filterByQuery(); 
    setFilteredCards(result); 
  } 
  
  const filterByTopic = () => { 
    if (topic === "All") return cards;
    return cards.filter(card => card.topic.toLowerCase() === topic.toLowerCase()); 
  } 
  
  const filterByQuery = () => { 
    if (!query.trim()) return filterByTopic(); 
    return cards.filter(card => card.question.toLowerCase().includes(query.toLowerCase()) || card.answer.toLowerCase().includes(query.toLowerCase())); 
  }

  const learnedCount = useMemo(
    () => filteredCards.reduce((counter, card) => (card.learned ? counter + 1 : counter), 0),
    [filteredCards]
  );

  const openCreateModal = () => {
    setModalMode("create");
    setEditingId(null);
    setModalInitial(undefined);
    setModalOpen(true);
  };

  const openEditModal = (card: Flashcard) => {
    setModalMode("edit");
    setEditingId(card.id);
    setModalInitial({
      question: card.question,
      answer: card.answer,
      topic: card.topic,
    });
    setModalOpen(true);
  };

  const handleSave = (data: { question: string; answer: string; topic: string }) => {
    if (modalMode === "create") {
      const res = addUC.execute({
        question: data.question,
        answer: data.answer,
        topic: data.topic as TopicKey,
      });
      setCards(res.db);
      setFilteredCards(res.db);
    } else if (modalMode === "edit" && editingId) {
      const res = updateUC.execute({
        id: editingId,
        question: data.question,
        answer: data.answer,
        topic: data.topic as TopicKey,
      });
      setCards(res.db);
      setFilteredCards(res.db);
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (!editingId) return;
    if (!window.confirm("Are you sure you want to delete this card?")) return;
    const res = deleteFlashcard.execute(editingId);
    setCards(res.db);
    setFilteredCards(res.db);
    setModalOpen(false);
  };


  const handleMenunAction = (id: string, action: string) => {
    const card = cards.find((card) => card.id === id);
    if (!card) return;
    if (action === "edit") {
      openEditModal(card);
      return;
    }

    if (action === "delete") {
      if (confirm("Delete this card?")) {
        const res = deleteFlashcard.execute(id);
        setCards(res.db);
        setFilteredCards(res.db);
      }
    }
  };

  const startStudyMode = () => {
    setIsStudyMode(true);
    const studyCards = cards.filter((card) => !card.learned);
    studyCards.filter((card) => {
      card.readonly = true;
    });
    setStudyQueue(studyCards);
    setStudyIndex(0);
  };

  const handleStudyAction = (action: "learned" | "revision") => {
    const card = studyQueue[studyIndex];
    if (action === "learned") {
    const res = updateUC.execute({
      id: card.id,
      question: card.question,
      answer: card.answer,
      topic: card.topic as TopicKey,
      learned: true,
    });
    setCards(res.db);
    setFilteredCards(res.db);
  }
  const next = studyIndex + 1;
  if (next >= studyQueue.length) {
    setIsStudyMode(false);
    cards.filter((card) => {
      card.readonly = false;
    });
    setCards(cards);
  } else {
    setStudyIndex(next);
  }
};

const shuffleQueue = () => {
  setStudyQueue(prev => prev.slice().sort(() => Math.random()));
  setStudyIndex(0);
};


  return (
    <>
      <Header />
      <ControlsBar
        topics={TOPICS}
        selectedTopic={topic}
        onTopicChange={handleTopicChange}
        query={query}
        onQueryChange={setQuery}
        onSearch={handleSearch}
        onActivateStudyMode={startStudyMode}
      />
      
      <Progress learned={learnedCount} total={filteredCards.length || 0} />

      <CardGrid
        items={filteredCards}
        onMenuAction={(id, action) => { handleMenunAction(id, action)}}
      />

      <Fab onClick={openCreateModal} />

      <CardFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        mode={modalMode}
        initial={modalInitial}
        topics={["Math", "History", "Programming", "Other"]}
        onSave={handleSave}
        onDelete={modalMode === "edit" ? handleDelete : undefined}
      />

      <StudyModeModal
        open={isStudyMode}
        queue={studyQueue}
        index={studyIndex}
        onAction={handleStudyAction}
        onShuffle={shuffleQueue}
      />
    </>
  );
}
