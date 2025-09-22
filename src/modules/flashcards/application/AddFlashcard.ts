import type { Flashcard, NewFlashcardInput } from "../domain/flashcard";
import { newId } from "../domain/id";
import type { FlashcardRepository } from "./FlashcardRepository";

export class AddFlashcard {
    private readonly repo: FlashcardRepository;

    constructor(repo: FlashcardRepository) {
        this.repo = repo;
    }

    execute(input: NewFlashcardInput): { saved: Flashcard; db: Flashcard[] } {
        const card: Flashcard = {
            id: newId(),
            question: input.question.trim(),
            answer: input.answer.trim(),
            topic: input.topic,
            learned: false,
            createdAt: Date.now(),
        };
      
        this.repo.add(card);
        const db = this.repo.listAll();
        return { saved: card, db };
    }
}
