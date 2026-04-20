import styles from './GradeSelect.module.css';

interface Props {
  onSelectGrade: (grade: number) => void;
}

const GRADES = [
  { grade: 1, emoji: '🌱', description: 'Counting, number sense, simple adding' },
  { grade: 2, emoji: '🌿', description: 'Place value, addition & subtraction to 100' },
  { grade: 3, emoji: '🌳', description: 'Multiplication, fractions, and measurement' },
  { grade: 4, emoji: '📐', description: 'Long multiplication, decimals, geometry' },
  { grade: 5, emoji: '🔢', description: 'Fraction operations, area & volume' },
  { grade: 6, emoji: '📊', description: 'Ratios, proportions, and integers' },
  { grade: 7, emoji: '🔭', description: 'Linear equations and percent' },
  { grade: 8, emoji: '🧮', description: 'Pythagorean theorem and linear functions' },
];

function GradeSelect({ onSelectGrade }: Props) {
  return (
    <div className={styles.container}>
      <h2 className={styles.heading}>Choose Your Grade</h2>
      <p className={styles.subtitle}>Select the grade that matches your level:</p>
      <div className={styles.grid}>
        {GRADES.map(({ grade, emoji, description }) => (
          <button
            key={grade}
            className={styles.card}
            onClick={() => onSelectGrade(grade)}
          >
            <span className={styles.emoji}>{emoji}</span>
            <span className={styles.label}>Grade {grade}</span>
            <span className={styles.description}>{description}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default GradeSelect;
