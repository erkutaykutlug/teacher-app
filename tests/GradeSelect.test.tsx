import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import GradeSelect from '../src/components/GradeSelect';

describe('GradeSelect', () => {
  it('renders all 8 grade cards', () => {
    render(<GradeSelect onSelectGrade={vi.fn()} />);
    for (let g = 1; g <= 8; g++) {
      expect(screen.getByText(`Grade ${g}`)).toBeInTheDocument();
    }
  });

  it('calls onSelectGrade with the correct grade number when clicked', async () => {
    const onSelectGrade = vi.fn();
    render(<GradeSelect onSelectGrade={onSelectGrade} />);

    await userEvent.click(screen.getByText('Grade 2'));
    expect(onSelectGrade).toHaveBeenCalledWith(2);
  });

  it('calls onSelectGrade(1) when Grade 1 is clicked', async () => {
    const onSelectGrade = vi.fn();
    render(<GradeSelect onSelectGrade={onSelectGrade} />);

    await userEvent.click(screen.getByText('Grade 1'));
    expect(onSelectGrade).toHaveBeenCalledWith(1);
  });

  it('calls onSelectGrade(8) when Grade 8 is clicked', async () => {
    const onSelectGrade = vi.fn();
    render(<GradeSelect onSelectGrade={onSelectGrade} />);

    await userEvent.click(screen.getByText('Grade 8'));
    expect(onSelectGrade).toHaveBeenCalledWith(8);
  });

  it('shows the heading "Choose Your Grade"', () => {
    render(<GradeSelect onSelectGrade={vi.fn()} />);
    expect(screen.getByText('Choose Your Grade')).toBeInTheDocument();
  });
});
