import { describe, it, expect } from 'vitest';
import addition from '../src/data/addition';

describe('Addition curriculum data integrity', () => {
  addition.lessons.forEach((lesson) => {
    describe(`Lesson: "${lesson.title}"`, () => {
      it('has at least one example', () => {
        expect(lesson.examples.length).toBeGreaterThan(0);
      });

      lesson.questions.forEach((question) => {
        describe(`Question: "${question.prompt}"`, () => {
          it('has exactly 4 choices', () => {
            expect(question.choices).toHaveLength(4);
          });

          it('contains the correct answer in choices', () => {
            expect(question.choices).toContain(question.answer);
          });

          it('has all unique choices', () => {
            const unique = new Set(question.choices);
            expect(unique.size).toBe(question.choices.length);
          });
        });
      });
    });
  });
});
