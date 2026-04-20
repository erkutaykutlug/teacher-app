/**
 * Export curriculum data from src/data/ to model/data/curriculum.json
 *
 * Run from repo root:
 *   node server/node_modules/.bin/tsx --tsconfig model/scripts/tsconfig.export.json model/scripts/export_curriculum.ts
 */

import { writeFileSync, mkdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { getTopicsForGrade } from '../../src/data/gradeRegistry.js';
import type { TopicEntry } from '../../src/data/topicRegistry.js';
import type { Lesson, Question } from '../../src/types/curriculum.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

interface ExportedQuestion {
  id: string;
  prompt: string;
  answer: number;
  choices: number[];
  explanation: string;
  unit?: string;
}

interface ExportedLesson {
  id: string;
  title: string;
  route: string;
  conceptText: string;
  questions: ExportedQuestion[];
}

interface ExportedTopic {
  id: string;
  name: string;
  grade: number;
  lessons: ExportedLesson[];
}

interface CurriculumExport {
  exportedAt: string;
  grades: number[];
  topics: ExportedTopic[];
}

const output: CurriculumExport = {
  exportedAt: new Date().toISOString(),
  grades: [1, 2, 3, 4, 5, 6, 7, 8],
  topics: [],
};

for (const grade of [1, 2, 3, 4, 5, 6, 7, 8]) {
  const entries: TopicEntry[] = getTopicsForGrade(grade);

  for (const entry of entries) {
    if (!entry.topic) continue;

    const exportedTopic: ExportedTopic = {
      id: entry.id,
      name: entry.name,
      grade,
      lessons: [],
    };

    for (const lesson of entry.topic.lessons) {
      const exportedLesson: ExportedLesson = {
        id: lesson.id,
        title: lesson.title,
        route: lesson.route,
        conceptText: lesson.conceptText,
        questions: lesson.questions.map((q: Question) => ({
          id: q.id,
          prompt: q.prompt,
          answer: q.answer,
          choices: q.choices,
          explanation: q.explanation,
          ...(q.unit ? { unit: q.unit } : {}),
        })),
      };
      exportedTopic.lessons.push(exportedLesson);
    }

    output.topics.push(exportedTopic);
  }
}

const outDir = join(__dirname, '..', 'data');
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'curriculum.json');
writeFileSync(outPath, JSON.stringify(output, null, 2), 'utf-8');

const totalLessons = output.topics.reduce((sum, t) => sum + t.lessons.length, 0);
const totalQuestions = output.topics.reduce(
  (sum, t) => sum + t.lessons.reduce((s, l) => s + l.questions.length, 0),
  0
);

console.log(`Exported ${output.topics.length} topics, ${totalLessons} lessons, ${totalQuestions} questions`);
console.log(`Grade distribution: ${[...new Set(output.topics.map(t => t.grade))].sort((a,b)=>a-b).join(', ')}`);
console.log(`Written to: ${outPath}`);
