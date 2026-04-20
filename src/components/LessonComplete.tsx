import styles from './LessonComplete.module.css';

interface Props {
  lessonTitle: string;
  correctCount: number;
  totalQuestions: number;
  totalPoints: number;
  onBackToMenu: () => void;
}

function LessonComplete({ lessonTitle, correctCount, totalQuestions, totalPoints, onBackToMenu }: Props) {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Lesson Complete!</h2>
      <p className={styles.lessonTitle}>{lessonTitle}</p>
      <p className={styles.score}>
        Score: {correctCount} / {totalQuestions}
      </p>
      <p className={styles.points}>Points: {totalPoints}</p>
      <button className={styles.backButton} onClick={onBackToMenu}>
        Back to Menu
      </button>
    </div>
  );
}

export default LessonComplete;
