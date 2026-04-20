import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TopicMenu from '../src/components/TopicMenu';
import type { TopicEntry } from '../src/components/TopicMenu';
import addition from '../src/data/addition';

const entries: TopicEntry[] = [
  {
    id: 'addition',
    name: 'Addition',
    description: 'Add numbers.',
    order: 1,
    grade: 2,
    topic: addition,
  },
  {
    id: 'fractions',
    name: 'Fractions',
    description: 'Learn fractions.',
    order: 2,
    grade: 2,
    // no topic — coming soon
  },
];

describe('TopicMenu', () => {
  it('renders all topic names', () => {
    render(
      <TopicMenu topics={entries} route="normal" onSelectTopic={vi.fn()} onChangeRoute={vi.fn()} />
    );
    expect(screen.getByText('Addition')).toBeInTheDocument();
    expect(screen.getByText('Fractions')).toBeInTheDocument();
  });

  it('shows "Coming Soon" for unimplemented topics', () => {
    render(
      <TopicMenu topics={entries} route="normal" onSelectTopic={vi.fn()} onChangeRoute={vi.fn()} />
    );
    expect(screen.getByText('Coming Soon')).toBeInTheDocument();
  });

  it('calls onSelectTopic when an implemented topic is clicked', async () => {
    const onSelectTopic = vi.fn();
    render(
      <TopicMenu topics={entries} route="normal" onSelectTopic={onSelectTopic} onChangeRoute={vi.fn()} />
    );
    await userEvent.click(screen.getByText('Addition'));
    expect(onSelectTopic).toHaveBeenCalledWith(addition);
  });

  it('calls onChangeRoute when toggle buttons clicked', async () => {
    const onChangeRoute = vi.fn();
    render(
      <TopicMenu topics={entries} route="normal" onSelectTopic={vi.fn()} onChangeRoute={onChangeRoute} />
    );
    await userEvent.click(screen.getByText('⚡ Challenge'));
    expect(onChangeRoute).toHaveBeenCalledWith('accelerated');
  });

  it('shows lesson count for implemented topics', () => {
    // Addition has 4 lessons — normal route sees 'normal' + 'both' = 1 normal + 3 both = 4
    render(
      <TopicMenu topics={entries} route="normal" onSelectTopic={vi.fn()} onChangeRoute={vi.fn()} />
    );
    expect(screen.getByText(/4 lessons/)).toBeInTheDocument();
  });

  it('accelerated route shows fewer addition lessons (only "both" tagged ones)', () => {
    // Normal-only lesson "Adding Small Numbers" is excluded — 3 lessons remain
    render(
      <TopicMenu topics={entries} route="accelerated" onSelectTopic={vi.fn()} onChangeRoute={vi.fn()} />
    );
    expect(screen.getByText(/3 lessons/)).toBeInTheDocument();
  });
});
