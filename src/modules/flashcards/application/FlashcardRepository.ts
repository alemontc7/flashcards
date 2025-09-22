import type { Flashcard } from "../domain/flashcard";

export interface FlashcardRepository {
    add(card: Flashcard): Flashcard;
    listAll(): Flashcard[];
    getById(id: string): Flashcard | undefined;
    update( id: string, changes: Partial<Omit<Flashcard, "id" | "createdAt">> ): Flashcard;
    remove( id: string): void;
}
