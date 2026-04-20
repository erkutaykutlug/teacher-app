import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LessonIntro from '../src/components/LessonIntro';
import addition from '../src/data/addition';
import volumeIntro from '../src/data/volumeIntro';

const lessonWithHints = addition.lessons[0]; // Adding Small Numbers — has visualHints
const lessonNoHints = addition.lessons[3];   // Adding Bigger Numbers — no visualHints

describe('LessonIntro', () => {
  it('renders the lesson title', () => {
    render(<LessonIntro lesson={lessonWithHints} onStart={vi.fn()} />);
    expect(screen.getByText('Adding Small Numbers')).toBeInTheDocument();
  });

  it('renders the conceptText', () => {
    render(<LessonIntro lesson={lessonWithHints} onStart={vi.fn()} />);
    expect(screen.getByText(lessonWithHints.conceptText)).toBeInTheDocument();
  });

  it('renders all example expressions and results', () => {
    render(<LessonIntro lesson={lessonWithHints} onStart={vi.fn()} />);
    expect(screen.getByText('1 + 1 = 2')).toBeInTheDocument();
    expect(screen.getByText('2 + 1 = 3')).toBeInTheDocument();
    expect(screen.getByText('3 + 2 = 5')).toBeInTheDocument();
  });

  it('renders visualHint when present', () => {
    render(<LessonIntro lesson={lessonWithHints} onStart={vi.fn()} />);
    expect(screen.getByText('🍎 + 🍎')).toBeInTheDocument();
  });

  it('renders no visualHint elements when absent', () => {
    render(<LessonIntro lesson={lessonNoHints} onStart={vi.fn()} />);
    // Adding Bigger Numbers has no visualHints — none of the hint texts appear
    expect(screen.queryByText('🍎 + 🍎')).not.toBeInTheDocument();
  });

  it('calls onStart when Start Quiz button is clicked', async () => {
    const onStart = vi.fn();
    render(<LessonIntro lesson={lessonWithHints} onStart={onStart} />);
    await userEvent.click(screen.getByText('Start Quiz'));
    expect(onStart).toHaveBeenCalledTimes(1);
  });

  it('appends unit to example results when unit is set', () => {
    const cylinderLesson = volumeIntro.lessons.find((l) => l.id === 'vol-cylinder')!;
    render(<LessonIntro lesson={cylinderLesson} onStart={vi.fn()} />);
    // First example: r=1, h=5 → result=5, unit='π' → shows "5π"
    expect(screen.getAllByText(/= 5π/).length).toBeGreaterThan(0);
  });

  it('does not show unit suffix when unit is absent', () => {
    render(<LessonIntro lesson={lessonWithHints} onStart={vi.fn()} />);
    expect(screen.getByText('1 + 1 = 2')).toBeInTheDocument(); // no trailing unit
  });
});
