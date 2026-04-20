import type { TopicEntry } from './topicRegistry';
import topicRegistry from './topicRegistry';
import { grade1Topics } from './grade1';
import { grade3Topics } from './grade3';
import { grade4Topics } from './grade4';
import { grade5Topics } from './grade5';
import { grade6Topics } from './grade6';
import { grade7Topics } from './grade7';
import { grade8Topics } from './grade8';

const gradeMap: Record<number, TopicEntry[]> = {
  1: grade1Topics,
  2: topicRegistry,
  3: grade3Topics,
  4: grade4Topics,
  5: grade5Topics,
  6: grade6Topics,
  7: grade7Topics,
  8: grade8Topics,
};

export function getTopicsForGrade(grade: number): TopicEntry[] {
  return gradeMap[grade] ?? topicRegistry;
}
