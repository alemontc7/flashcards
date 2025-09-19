import "./App.css";
import { AddFlashcard } from "./modules/flashcards/application/AddFlashcard";
import { LocalStorageFlashcardRepository } from "./modules/flashcards/infrastructure/LocalStorageFlashcardRepository";
import AddFlashcardForm from "./modules/form/AddFlashcardForm";

const repo = new LocalStorageFlashcardRepository();
const addFlashcard = new AddFlashcard(repo);

export default function App() {
  return <AddFlashcardForm addFlashcard={addFlashcard} />;
}
