import { useState } from 'react';
import type { Question } from '../types/curriculum';
import styles from './QuestionScreen.module.css';

const EMOJIS = ['🐱', '🐶', '🐸', '🦊', '🐼', '🐣', '🦄', '🐧', '🦁', '🐰'];

function parseAdditionParts(prompt: string): [number, number] | null {
  const match = prompt.match(/What is (\d+) \+ (\d+)\?/);
  if (!match) return null;
  const a = parseInt(match[1], 10);
  const b = parseInt(match[2], 10);
  if (a > 10 || b > 10) return null;
  return [a, b];
}

interface Props {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (wasCorrect: boolean) => void;
  onNext: () => void;
}

function QuestionScreen({ question, questionNumber, totalQuestions, onAnswer, onNext }: Props) {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);

  function handleChoiceClick(choice: number): void {
    if (selectedChoice !== null) return;
    setSelectedChoice(choice);
    onAnswer(choice === question.answer);
  }

  const isLast = questionNumber === totalQuestions;
  const emoji = EMOJIS[(questionNumber - 1) % EMOJIS.length];
  const visualParts = parseAdditionParts(question.prompt);

  return (
    <div className={styles.container}>
      <p className={styles.progress}>Q {questionNumber} of {totalQuestions}</p>
      <p className={styles.prompt}>{question.prompt}</p>
      {visualParts !== null && (
        <div className={styles.visualAid} data-testid="visual-aid">
          <div className={styles.visualGroup}>
            {visualParts[0] === 0
              ? <span className={styles.visualEmpty}>(nothing)</span>
              : Array.from({ length: visualParts[0] }).map((_, i) => (
                  <span key={i} className={styles.visualEmoji}>{emoji}</span>
                ))
            }
          </div>
          <span className={styles.visualOperator}>+</span>
          <div className={styles.visualGroup}>
            {visualParts[1] === 0
              ? <span className={styles.visualEmpty}>(nothing)</span>
              : Array.from({ length: visualParts[1] }).map((_, i) => (
                  <span key={i} className={styles.visualEmoji}>{emoji}</span>
                ))
            }
          </div>
        </div>
      )}
      <ul className={styles.choiceList}>
        {question.choices.map((choice) => {
          const state =
            selectedChoice === null
              ? 'idle'
              : choice === question.answer
              ? 'correct'
              : choice === selectedChoice
              ? 'wrong'
              : 'idle';

          const choiceClass =
            state === 'correct'
              ? styles.choiceCorrect
              : state === 'wrong'
              ? styles.choiceWrong
              : styles.choiceDefault;

          const icon =
            state === 'correct' ? '✓' : state === 'wrong' ? '✗' : null;

          return (
            <li key={choice}>
              <button
                className={`${styles.choiceButton} ${choiceClass}`}
                data-state={state}
                onClick={() => handleChoiceClick(choice)}
              >
                {icon && <span className={styles.choiceIcon}>{icon}</span>}
                {choice}{question.unit ?? ''}
              </button>
            </li>
          );
        })}
      </ul>
      {selectedChoice !== null && selectedChoice !== question.answer && (
        <div className={styles.feedbackBox}>
          <div className={styles.feedbackEmoji}>😬</div>
          <p className={styles.feedbackLabel}>Oops! Here's a hint:</p>
          <p className={styles.feedbackText}>{question.explanation}</p>
        </div>
      )}
      {selectedChoice !== null && (
        <button className={styles.nextButton} onClick={onNext}>
          {isLast ? 'Finish' : 'Next'}
        </button>
      )}
    </div>
  );
}

export default QuestionScreen;
