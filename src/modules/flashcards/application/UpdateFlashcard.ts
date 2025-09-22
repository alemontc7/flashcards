import type { Flashcard, TopicKey } from "../domain/flashcard";
import type { FlashcardRepository } from "./FlashcardRepository";

export type UpdateFlashcardInput = {
    id: string;
    question?: string;
    answer?: string;
    topic?: TopicKey;
    learned?: boolean;
};

export class UpdateFlashcard {
    private readonly repo: FlashcardRepository
    constructor(repo: FlashcardRepository) {
        this.repo = repo;
    }

    execute(input: UpdateFlashcardInput): { updated: Flashcard; db: Flashcard[] } {
        const changes: Partial<Omit<Flashcard, "id" | "createdAt">> = {};
        
        if (input.question !== undefined) changes.question = input.question.trim();
        if (input.answer !== undefined) changes.answer = input.answer.trim();
        if (input.topic !== undefined) changes.topic = input.topic;
        if (input.learned !== undefined) changes.learned = input.learned;
        
        const updated = this.repo.update(input.id, changes);
        const db = this.repo.listAll();
        return { updated, db };
    }
}
