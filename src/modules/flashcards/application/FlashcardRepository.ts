import type { Flashcard } from "../domain/flashcard";

export interface FlashcardRepository {
  add(card: Flashcard): Flashcard;
  listAll(): Flashcard[];
}
