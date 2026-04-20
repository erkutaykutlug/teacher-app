# Teacher App — Step 1 Summary

## What Was Built

Step 1 establishes the project foundation for a kid-focused educational web app starting with elementary school mathematics (addition).

### Files Created

| File | Purpose |
|------|---------|
| `src/types/curriculum.ts` | TypeScript interfaces: `Example`, `Question`, `Lesson`, `Topic` |
| `src/data/addition.ts` | Full addition curriculum: 4 lessons, 16 questions total |
| `src/App.tsx` | Root component — renders topic name and lesson list |
| `src/main.tsx` | React app entry point |
| `src/index.css` | Global base styles |
| `src/App.module.css` | Component-scoped styles for App |
| `tests/curriculum.test.ts` | Data integrity tests for curriculum content |
| `tests/App.test.tsx` | Smoke tests for App component rendering |
| `tests/setup.ts` | Vitest setup (jest-dom matchers) |
| `index.html` | HTML entry point |
| `package.json` | Dependencies and scripts |
| `tsconfig.json` | TypeScript configuration |
| `vite.config.ts` | Vite + Vitest configuration |

### Curriculum: Addition Topic (4 Lessons)

1. **Adding Small Numbers** — Joining groups concept; numbers 1–5; 5 examples, 5 questions
2. **Adding Zero** — Zero doesn't change a number; 3 examples, 3 questions
3. **Adding to 10** — Sums up to 10; 5 examples, 5 questions
4. **Adding Bigger Numbers** — Two-digit addition (no carry); 3 examples, 3 questions

Every question has exactly 4 choices, includes the correct answer, and provides a plain-English explanation.

## How to Run

```bash
cd /home/erkuts_wsl/repos/teacher_app

# Install dependencies
npm install

# Run unit tests
npm test

# Start development server (http://localhost:5173)
npm run dev
```

## What Comes Next (Step 2)

- **Concept introduction screen**: Display `lesson.conceptText` and `lesson.examples` with visual hints
- Navigation: TopicMenu → LessonIntro → QuestionScreen flow
- Points system and reward feedback
