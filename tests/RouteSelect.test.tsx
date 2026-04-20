import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RouteSelect from '../src/components/RouteSelect';

describe('RouteSelect', () => {
  it('renders both route options', () => {
    render(<RouteSelect onSelectRoute={vi.fn()} />);
    expect(screen.getByText('Step by Step')).toBeInTheDocument();
    expect(screen.getByText('Challenge Mode')).toBeInTheDocument();
  });

  it('calls onSelectRoute("normal") when normal card clicked', async () => {
    const onSelectRoute = vi.fn();
    render(<RouteSelect onSelectRoute={onSelectRoute} />);
    await userEvent.click(screen.getByText('Step by Step'));
    expect(onSelectRoute).toHaveBeenCalledWith('normal');
  });

  it('calls onSelectRoute("accelerated") when challenge card clicked', async () => {
    const onSelectRoute = vi.fn();
    render(<RouteSelect onSelectRoute={onSelectRoute} />);
    await userEvent.click(screen.getByText('Challenge Mode'));
    expect(onSelectRoute).toHaveBeenCalledWith('accelerated');
  });
});
