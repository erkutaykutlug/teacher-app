import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LessonComplete from '../src/components/LessonComplete';

function renderComplete(overrides = {}) {
  const props = {
    lessonTitle: 'Adding Small Numbers',
    correctCount: 4,
    totalQuestions: 5,
    totalPoints: 40,
    onBackToMenu: vi.fn(),
    ...overrides,
  };
  return { ...render(<LessonComplete {...props} />), ...props };
}

describe('LessonComplete', () => {
  it('renders the lesson title', () => {
    renderComplete();
    expect(screen.getByText('Adding Small Numbers')).toBeInTheDocument();
  });

  it('renders the score', () => {
    renderComplete();
    expect(screen.getByText('Score: 4 / 5')).toBeInTheDocument();
  });

  it('renders the points', () => {
    renderComplete();
    expect(screen.getByText('Points: 40')).toBeInTheDocument();
  });

  it('calls onBackToMenu when back button clicked', async () => {
    const { onBackToMenu } = renderComplete();
    await userEvent.click(screen.getByText('Back to Menu'));
    expect(onBackToMenu).toHaveBeenCalledTimes(1);
  });
});
