import type { FlashcardRepository } from "../application/FlashcardRepository";
import type { Flashcard } from "../domain/flashcard";

const STORAGE_KEY = "cards.v1";

function readDB(): Flashcard[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Flashcard[]) : [];
  } catch {
    return [];
  }
}

function writeDB(all: Flashcard[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export class LocalStorageFlashcardRepository implements FlashcardRepository {
  add(card: Flashcard): Flashcard {
    const all = readDB();
    all.unshift(card);
    writeDB(all);
    return card;
  }
  listAll(): Flashcard[] {
    return readDB();
  }
}
