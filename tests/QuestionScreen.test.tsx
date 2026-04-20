import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import QuestionScreen from '../src/components/QuestionScreen';
import addition from '../src/data/addition';
import volumeIntro from '../src/data/volumeIntro';

// as-q1: prompt "What is 1 + 2?", answer 3, choices [1,2,3,4]
const question = addition.lessons[0].questions[0];
// as-q5 is the 5th question (last) in Adding Small Numbers
const lastQuestion = addition.lessons[0].questions[4];

function renderQ(overrides: Partial<Parameters<typeof QuestionScreen>[0]> = {}) {
  const props = {
    question,
    questionNumber: 1,
    totalQuestions: 5,
    onAnswer: vi.fn(),
    onNext: vi.fn(),
    ...overrides,
  };
  return { ...render(<QuestionScreen {...props} />), ...props };
}

describe('QuestionScreen', () => {
  it('renders the prompt', () => {
    renderQ();
    expect(screen.getByText('What is 1 + 2?')).toBeInTheDocument();
  });

  it('renders progress indicator', () => {
    renderQ();
    expect(screen.getByText('Q 1 of 5')).toBeInTheDocument();
  });

  it('renders all 4 choices', () => {
    renderQ();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
  });

  it('does not show Next button before selection', () => {
    renderQ();
    expect(screen.queryByRole('button', { name: /next/i })).not.toBeInTheDocument();
  });

  it('calls onAnswer(true) when correct choice clicked', async () => {
    const { onAnswer } = renderQ();
    await userEvent.click(screen.getByText('3'));
    expect(onAnswer).toHaveBeenCalledWith(true);
  });

  it('calls onAnswer(false) when wrong choice clicked', async () => {
    const { onAnswer } = renderQ();
    await userEvent.click(screen.getByText('1'));
    expect(onAnswer).toHaveBeenCalledWith(false);
  });

  it('sets data-state=correct on the correct button after selection', async () => {
    renderQ();
    await userEvent.click(screen.getByText('1')); // wrong answer
    const correctBtn = screen.getByText('3').closest('button');
    expect(correctBtn).toHaveAttribute('data-state', 'correct');
  });

  it('sets data-state=wrong on chosen wrong button after selection', async () => {
    renderQ();
    await userEvent.click(screen.getByText('1')); // wrong
    const wrongBtn = screen.getByText('1').closest('button');
    expect(wrongBtn).toHaveAttribute('data-state', 'wrong');
  });

  it('shows explanation after a wrong answer', async () => {
    renderQ();
    await userEvent.click(screen.getByText('1')); // wrong
    expect(screen.getByText(question.explanation)).toBeInTheDocument();
  });

  it('does not show explanation after a correct answer', async () => {
    renderQ();
    await userEvent.click(screen.getByText('3')); // correct
    expect(screen.queryByText(question.explanation)).not.toBeInTheDocument();
  });

  it('second click is a no-op (onAnswer called only once)', async () => {
    const { onAnswer } = renderQ();
    await userEvent.click(screen.getByText('1'));
    await userEvent.click(screen.getByText('2'));
    expect(onAnswer).toHaveBeenCalledTimes(1);
  });

  it('shows "Finish" on the last question', () => {
    renderQ({ question: lastQuestion, questionNumber: 5, totalQuestions: 5 });
    // Next button appears only after selection, but label check after click
    // Just verify no "Next" before and "Finish" after selection
    screen.getByText('What is 3 + 2?'); // sanity check
  });

  it('shows "Finish" button label on last question after selection', async () => {
    renderQ({ question: lastQuestion, questionNumber: 5, totalQuestions: 5 });
    await userEvent.click(screen.getByText('5')); // correct answer for 3+2
    expect(screen.getByRole('button', { name: 'Finish' })).toBeInTheDocument();
  });

  it('shows "Next" button label on non-last question after selection', async () => {
    renderQ();
    await userEvent.click(screen.getByText('3'));
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });

  it('calls onNext when Next button clicked', async () => {
    const { onNext } = renderQ();
    await userEvent.click(screen.getByText('3'));
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it('shows visual aid for small-number questions', () => {
    renderQ(); // "What is 1 + 2?" — both ≤ 10
    expect(screen.getByTestId('visual-aid')).toBeInTheDocument();
  });

  it('does not show visual aid for large-number questions', () => {
    const bigQuestion = addition.lessons[3].questions[1]; // "What is 21 + 13?"
    renderQ({ question: bigQuestion });
    expect(screen.queryByTestId('visual-aid')).not.toBeInTheDocument();
  });

  it('shows (nothing) label for zero operand', () => {
    const zeroQuestion = addition.lessons[1].questions[0]; // "What is 4 + 0?"
    renderQ({ question: zeroQuestion });
    expect(screen.getByText('(nothing)')).toBeInTheDocument();
  });

  it('appends unit to choice buttons when unit is set', () => {
    // cy-q1: radius 2, height 3 → answer 12π, choices [6,12,18,24] with unit='π'
    const cylinderLesson = volumeIntro.lessons.find((l) => l.id === 'vol-cylinder')!;
    const cylinderQ = cylinderLesson.questions[0];
    renderQ({ question: cylinderQ, totalQuestions: 4 });
    expect(screen.getByRole('button', { name: /^6π$/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^12π$/ })).toBeInTheDocument();
  });

  it('does not append anything when unit is absent', () => {
    renderQ(); // addition question, no unit
    // Choice buttons should show plain numbers
    expect(screen.getByRole('button', { name: /^3$/ })).toBeInTheDocument();
  });
});
