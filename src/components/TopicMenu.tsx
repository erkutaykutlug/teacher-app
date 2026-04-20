import type { Topic } from '../types/curriculum';
import type { TopicEntry } from '../data/topicRegistry';
import styles from './TopicMenu.module.css';

export type { TopicEntry };

interface Props {
  topics: TopicEntry[];
  route: 'normal' | 'accelerated';
  onSelectTopic: (topic: Topic) => void;
  onChangeRoute: (route: 'normal' | 'accelerated') => void;
}

function TopicMenu({ topics, route, onSelectTopic, onChangeRoute }: Props) {
  const sorted = [...topics].sort((a, b) => a.order - b.order);

  return (
    <div className={styles.container}>
      <div className={styles.routeToggle}>
        <button
          className={`${styles.toggleBtn} ${route === 'normal' ? styles.toggleActive : ''}`}
          onClick={() => onChangeRoute('normal')}
        >
          🐢 Step by Step
        </button>
        <button
          className={`${styles.toggleBtn} ${route === 'accelerated' ? styles.toggleActive : ''}`}
          onClick={() => onChangeRoute('accelerated')}
        >
          ⚡ Challenge
        </button>
      </div>
      <p className={styles.subtitle}>Choose a topic:</p>
      <ul className={styles.topicList}>
        {sorted.map((entry) => {
          const lessonCount = entry.topic
            ? entry.topic.lessons.filter(
                (l) => l.route === route || l.route === 'both'
              ).length
            : 0;

          return (
            <li key={entry.id}>
              {entry.topic ? (
                <button
                  className={styles.topicButton}
                  onClick={() => onSelectTopic(entry.topic!)}
                >
                  <span className={styles.topicName}>{entry.name}</span>
                  <span className={styles.topicMeta}>
                    {entry.description} · {lessonCount} lesson{lessonCount !== 1 ? 's' : ''}
                  </span>
                </button>
              ) : (
                <div className={styles.topicLocked}>
                  <span className={styles.topicName}>{entry.name}</span>
                  <span className={styles.topicMeta}>{entry.description}</span>
                  <span className={styles.comingSoon}>Coming Soon</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TopicMenu;
