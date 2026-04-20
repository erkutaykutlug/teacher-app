import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LessonMenu from '../src/components/LessonMenu';
import addition from '../src/data/addition';

describe('LessonMenu', () => {
  it('renders the topic name', () => {
    render(<LessonMenu topic={addition} onSelectLesson={vi.fn()} />);
    expect(screen.getByText('Addition')).toBeInTheDocument();
  });

  it('renders all lesson titles', () => {
    render(<LessonMenu topic={addition} onSelectLesson={vi.fn()} />);
    expect(screen.getByText('Adding Small Numbers')).toBeInTheDocument();
    expect(screen.getByText('Adding Zero')).toBeInTheDocument();
    expect(screen.getByText('Adding to 10')).toBeInTheDocument();
    expect(screen.getByText('Adding Bigger Numbers')).toBeInTheDocument();
  });

  it('calls onSelectLesson with the correct lesson when clicked', async () => {
    const onSelectLesson = vi.fn();
    render(<LessonMenu topic={addition} onSelectLesson={onSelectLesson} />);
    await userEvent.click(screen.getByText('Adding Zero'));
    expect(onSelectLesson).toHaveBeenCalledTimes(1);
    expect(onSelectLesson).toHaveBeenCalledWith(addition.lessons[1]);
  });
});
