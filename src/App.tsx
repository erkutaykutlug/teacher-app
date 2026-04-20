import { useState } from 'react';
import type { Lesson, Topic } from './types/curriculum';
import { getTopicsForGrade } from './data/gradeRegistry';
import GradeSelect from './components/GradeSelect';
import RouteSelect from './components/RouteSelect';
import TopicMenu from './components/TopicMenu';
import LessonMenu from './components/LessonMenu';
import LessonIntro from './components/LessonIntro';
import QuestionScreen from './components/QuestionScreen';
import LessonComplete from './components/LessonComplete';
import ChatWidget from './components/ChatWidget';
import styles from './App.module.css';

type Screen = 'grade-select' | 'route-select' | 'topic-menu' | 'lesson-menu' | 'intro' | 'question' | 'complete';
type SelectedRoute = 'normal' | 'accelerated';

const POINTS_PER_CORRECT = 10;

function filterByRoute(topic: Topic, route: SelectedRoute): Topic {
  return {
    ...topic,
    lessons: topic.lessons.filter((l) => l.route === route || l.route === 'both'),
  };
}

function App() {
  const [screen, setScreen] = useState<Screen>('grade-select');
  const [grade, setGrade] = useState<number>(2);
  const [route, setRoute] = useState<SelectedRoute>('normal');
  const [activeTopic, setActiveTopic] = useState<Topic | null>(null);
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [questionIndex, setQuestionIndex] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [totalPoints, setTotalPoints] = useState<number>(0);

  function handleSelectGrade(g: number): void {
    setGrade(g);
    setScreen('route-select');
  }

  function handleSelectRoute(r: SelectedRoute): void {
    setRoute(r);
    setScreen('topic-menu');
  }

  function handleSelectTopic(topic: Topic): void {
    setActiveTopic(topic);
    setScreen('lesson-menu');
  }

  function handleSelectLesson(lesson: Lesson): void {
    setActiveLesson(lesson);
    setQuestionIndex(0);
    setCorrectCount(0);
    setScreen('intro');
  }

  function handleStartQuiz(): void {
    setScreen('question');
  }

  function handleAnswer(wasCorrect: boolean): void {
    if (wasCorrect) {
      setCorrectCount((c) => c + 1);
      setTotalPoints((p) => p + POINTS_PER_CORRECT);
    }
  }

  function handleNext(): void {
    if (!activeLesson) return;
    if (questionIndex + 1 >= activeLesson.questions.length) {
      setScreen('complete');
    } else {
      setQuestionIndex((i) => i + 1);
    }
  }

  function handleBackToLessons(): void {
    setScreen('lesson-menu');
    setActiveLesson(null);
    setQuestionIndex(0);
    setCorrectCount(0);
  }

  function handleBackToTopics(): void {
    setScreen('topic-menu');
    setActiveTopic(null);
  }

  const filteredTopic = activeTopic ? filterByRoute(activeTopic, route) : null;
  const showPoints = screen !== 'grade-select' && screen !== 'route-select' && screen !== 'topic-menu' && screen !== 'lesson-menu';
  const showChat = screen === 'intro' || screen === 'question' || screen === 'complete';
  const lessonContext = activeTopic && activeLesson
    ? `${activeTopic.name} > ${activeLesson.title}`
    : undefined;

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Welcome to Teacher App!</h1>
      {showPoints && (
        <div className={styles.pointsBadge}>Points: {totalPoints}</div>
      )}
      {screen === 'grade-select' && (
        <GradeSelect onSelectGrade={handleSelectGrade} />
      )}
      {screen === 'route-select' && (
        <RouteSelect onSelectRoute={handleSelectRoute} />
      )}
      {screen === 'topic-menu' && (
        <TopicMenu
          topics={getTopicsForGrade(grade)}
          route={route}
          onSelectTopic={handleSelectTopic}
          onChangeRoute={handleSelectRoute}
        />
      )}
      {screen === 'lesson-menu' && filteredTopic && (
        <LessonMenu
          topic={filteredTopic}
          onSelectLesson={handleSelectLesson}
          onBack={handleBackToTopics}
        />
      )}
      {screen === 'intro' && activeLesson && (
        <LessonIntro lesson={activeLesson} onStart={handleStartQuiz} />
      )}
      {screen === 'question' && activeLesson && (
        <QuestionScreen
          key={activeLesson.questions[questionIndex].id}
          question={activeLesson.questions[questionIndex]}
          questionNumber={questionIndex + 1}
          totalQuestions={activeLesson.questions.length}
          onAnswer={handleAnswer}
          onNext={handleNext}
        />
      )}
      {screen === 'complete' && activeLesson && (
        <LessonComplete
          lessonTitle={activeLesson.title}
          correctCount={correctCount}
          totalQuestions={activeLesson.questions.length}
          totalPoints={totalPoints}
          onBackToMenu={handleBackToLessons}
        />
      )}
      {showChat && (
        <ChatWidget grade={grade} lessonContext={lessonContext} />
      )}
    </div>
  );
}

export default App;
