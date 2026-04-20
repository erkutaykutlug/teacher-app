import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App';
import addition from '../src/data/addition';

// Helper: navigate past grade-select, route-select, and topic-menu to the Addition lesson list
async function goToAdditionLessons() {
  render(<App />);
  await userEvent.click(screen.getByText('Grade 2'));      // grade-select
  await userEvent.click(screen.getByText('Step by Step'));  // route-select
  await userEvent.click(screen.getByText('Addition'));      // topic-menu
}

describe('App', () => {
  it('renders without crashing', () => {
    render(<App />);
    expect(screen.getByText('Welcome to Teacher App!')).toBeInTheDocument();
  });

  it('shows grade selection screen first', () => {
    render(<App />);
    expect(screen.getByText('Choose Your Grade')).toBeInTheDocument();
  });

  it('navigating to grade 2 shows route selection screen', async () => {
    render(<App />);
    await userEvent.click(screen.getByText('Grade 2'));
    expect(screen.getByText('Choose Your Path')).toBeInTheDocument();
  });

  it('navigating to normal route shows topic menu', async () => {
    render(<App />);
    await userEvent.click(screen.getByText('Grade 2'));
    await userEvent.click(screen.getByText('Step by Step'));
    expect(screen.getByText('Addition')).toBeInTheDocument();
  });

  it('topic menu lists all topics including coming-soon ones', async () => {
    render(<App />);
    await userEvent.click(screen.getByText('Grade 2'));
    await userEvent.click(screen.getByText('Step by Step'));
    expect(screen.getByText('Place Value')).toBeInTheDocument();
    expect(screen.getByText('Subtraction')).toBeInTheDocument();
    expect(screen.getByText('Fractions')).toBeInTheDocument();
  });

  it('clicking an implemented topic shows lesson list', async () => {
    await goToAdditionLessons();
    expect(screen.getByText('Adding Small Numbers')).toBeInTheDocument();
    expect(screen.getByText('Adding Zero')).toBeInTheDocument();
  });

  it('normal route shows only normal+both lessons for addition', async () => {
    await goToAdditionLessons();
    expect(screen.getByText('Adding Small Numbers')).toBeInTheDocument(); // 'normal'
    expect(screen.getByText('Adding Zero')).toBeInTheDocument();           // 'both'
  });

  it('clicking a lesson shows LessonIntro with conceptText', async () => {
    await goToAdditionLessons();
    await userEvent.click(screen.getByText('Adding Small Numbers'));
    expect(screen.getByText(addition.lessons[0].conceptText)).toBeInTheDocument();
  });

  it('Start Quiz button is visible on intro screen', async () => {
    await goToAdditionLessons();
    await userEvent.click(screen.getByText('Adding Small Numbers'));
    expect(screen.getByText('Start Quiz')).toBeInTheDocument();
  });

  it('starting quiz shows first question', async () => {
    await goToAdditionLessons();
    await userEvent.click(screen.getByText('Adding Small Numbers'));
    await userEvent.click(screen.getByText('Start Quiz'));
    expect(screen.getByText(addition.lessons[0].questions[0].prompt)).toBeInTheDocument();
  });

  it('points badge absent on grade-select, route-select and topic screens', async () => {
    render(<App />);
    expect(screen.queryByText(/Points:/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByText('Grade 2'));
    expect(screen.queryByText(/Points:/)).not.toBeInTheDocument();
    await userEvent.click(screen.getByText('Step by Step'));
    expect(screen.queryByText(/Points:/)).not.toBeInTheDocument();
  });

  it('points badge visible during quiz', async () => {
    await goToAdditionLessons();
    await userEvent.click(screen.getByText('Adding Small Numbers'));
    await userEvent.click(screen.getByText('Start Quiz'));
    expect(screen.getByText(/Points:/)).toBeInTheDocument();
  });

  it('accelerated route hides normal-only lessons', async () => {
    render(<App />);
    await userEvent.click(screen.getByText('Grade 2'));
    await userEvent.click(screen.getByText('Challenge Mode'));
    await userEvent.click(screen.getByText('Addition'));
    expect(screen.queryByText('Adding Small Numbers')).not.toBeInTheDocument();
    expect(screen.getByText('Adding Zero')).toBeInTheDocument(); // 'both'
  });

  it('ChatWidget is visible on intro screen', async () => {
    await goToAdditionLessons();
    await userEvent.click(screen.getByText('Adding Small Numbers'));
    expect(screen.getByText('💬 Ask Teacher')).toBeInTheDocument();
  });

  it('ChatWidget is not visible on grade-select screen', () => {
    render(<App />);
    expect(screen.queryByText('💬 Ask Teacher')).not.toBeInTheDocument();
  });

  it('ChatWidget is not visible on route-select screen', async () => {
    render(<App />);
    await userEvent.click(screen.getByText('Grade 2'));
    expect(screen.queryByText('💬 Ask Teacher')).not.toBeInTheDocument();
  });

  it('selecting grade 1 shows grade 1 topics', async () => {
    render(<App />);
    await userEvent.click(screen.getByText('Grade 1'));
    await userEvent.click(screen.getByText('Step by Step'));
    expect(screen.getByText('Counting to 20')).toBeInTheDocument();
  });
});
