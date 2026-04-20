import styles from './RouteSelect.module.css';

interface Props {
  onSelectRoute: (route: 'normal' | 'accelerated') => void;
}

function RouteSelect({ onSelectRoute }: Props) {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Choose Your Path</h2>
      <p className={styles.subtitle}>How would you like to learn?</p>
      <div className={styles.cards}>
        <button className={`${styles.card} ${styles.cardNormal}`} onClick={() => onSelectRoute('normal')}>
          <div className={styles.cardEmoji}>🐢</div>
          <div className={styles.cardTitle}>Step by Step</div>
          <div className={styles.cardDesc}>Learn each concept at your own pace with lots of practice.</div>
        </button>
        <button className={`${styles.card} ${styles.cardAccel}`} onClick={() => onSelectRoute('accelerated')}>
          <div className={styles.cardEmoji}>⚡</div>
          <div className={styles.cardTitle}>Challenge Mode</div>
          <div className={styles.cardDesc}>Move faster with harder problems and bigger jumps.</div>
        </button>
      </div>
    </div>
  );
}

export default RouteSelect;
