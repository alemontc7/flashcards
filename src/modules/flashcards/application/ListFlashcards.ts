import type { Flashcard } from "../domain/flashcard";
import type { FlashcardRepository } from "./FlashcardRepository";

export class ListFlashcards {
    private readonly repo: FlashcardRepository;
    constructor(repo: FlashcardRepository) {
      this.repo = repo;
    }

    execute(): Flashcard[] {
      return this.repo.listAll();
    }
}
