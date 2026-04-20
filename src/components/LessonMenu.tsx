import type { Topic, Lesson } from '../types/curriculum';
import styles from './LessonMenu.module.css';

interface Props {
  topic: Topic;
  onSelectLesson: (lesson: Lesson) => void;
  onBack?: () => void;
}

function LessonMenu({ topic, onSelectLesson, onBack }: Props) {
  return (
    <div className={styles.container}>
      {onBack && (
        <button className={styles.backButton} onClick={onBack}>← Topics</button>
      )}
      <h2 className={styles.topicName}>{topic.name}</h2>
      <p className={styles.subtitle}>Choose a lesson to get started:</p>
      <ul className={styles.lessonList}>
        {topic.lessons.map((lesson) => (
          <li key={lesson.id}>
            <button
              className={styles.lessonButton}
              onClick={() => onSelectLesson(lesson)}
            >
              {lesson.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default LessonMenu;
