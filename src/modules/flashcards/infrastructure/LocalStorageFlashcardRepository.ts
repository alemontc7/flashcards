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
        const cards = readDB();
        cards.unshift(card);
        writeDB(cards);
        return card;
    }
  
    listAll(): Flashcard[] {
        return readDB();
    }

    getById(id: string): Flashcard | undefined {
        const cards = readDB();
        return cards.find(card => card.id === id);
    }

    update(id: string, changes: Partial<Omit<Flashcard, "id" | "createdAt">>): Flashcard {
        const cards = readDB();
        const indexToBeEdited = cards.findIndex(card => card.id === id);
        if (indexToBeEdited === -1) throw new Error("Card not found");
        const current = cards[indexToBeEdited];
        const updatedFlashcard: Flashcard = {
            ...current,
            ...changes,
            id: current.id,
            createdAt: current.createdAt,
        };
        cards[indexToBeEdited] = updatedFlashcard;
        writeDB(cards);
        return updatedFlashcard;
    }

    remove(id: string): void {
        const cards = readDB();
        const flashcardsAfterRemoval = cards.filter((card) => card.id !== id);
        writeDB(flashcardsAfterRemoval);
    }
}
