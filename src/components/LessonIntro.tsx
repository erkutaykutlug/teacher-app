import type { Lesson } from '../types/curriculum';
import styles from './LessonIntro.module.css';

interface Props {
  lesson: Lesson;
  onStart: () => void;
}

function LessonIntro({ lesson, onStart }: Props) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>{lesson.title}</h2>
      <p className={styles.conceptText}>{lesson.conceptText}</p>
      <div className={styles.examples}>
        {lesson.examples.map((ex, i) => (
          <div key={i} className={styles.exampleCard}>
            <span className={styles.expression}>{ex.expression} = {ex.result}{ex.unit ?? ''}</span>
            {ex.visualHint && (
              <span className={styles.visualHint}>{ex.visualHint}</span>
            )}
          </div>
        ))}
      </div>
      <button className={styles.startButton} onClick={onStart}>
        Start Quiz
      </button>
    </div>
  );
}

export default LessonIntro;
