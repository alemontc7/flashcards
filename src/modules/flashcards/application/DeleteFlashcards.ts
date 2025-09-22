import type { Flashcard } from "../domain/flashcard";
import type { FlashcardRepository } from "./FlashcardRepository";

export class DeleteFlashcard {
    private readonly repo: FlashcardRepository
    constructor(repo: FlashcardRepository) {
        this.repo = repo;
    }

    execute(id: string): { db: Flashcard[] } {
        this.repo.remove(id);
        const db = this.repo.listAll();
        return { db };
    }
}
