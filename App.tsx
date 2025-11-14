import React, { useState, useEffect, useCallback } from 'react';
import type { Question, QuizState } from './types';
import { QUESTIONS } from './constants';
import Header from './components/Header';
import RuleCard from './components/RuleCard';
import QuizCard from './components/QuizCard';
import ResultCard from './components/ResultCard';

const App: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>('rules');
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);

  const shuffleQuestions = useCallback(() => {
    setQuestions([...QUESTIONS].sort(() => Math.random() - 0.5));
  }, []);

  useEffect(() => {
    shuffleQuestions();
  }, [shuffleQuestions]);

  const handleStartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    shuffleQuestions();
    setQuizState('in_progress');
  };
  
  const handleAnswer = (isCorrect: boolean) => {
    if (isCorrect) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setQuizState('finished');
    }
  };
  
  const renderContent = () => {
    switch(quizState) {
      case 'rules':
        return <RuleCard onStart={handleStartQuiz} />;
      case 'in_progress':
        if (questions.length === 0) return null;
        return (
          <QuizCard
            question={questions[currentQuestionIndex]}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
            onNext={handleNextQuestion}
          />
        );
      case 'finished':
        return <ResultCard score={score} totalQuestions={questions.length} onRestart={handleStartQuiz} />;
      default:
        return <RuleCard onStart={handleStartQuiz} />;
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text flex flex-col font-sans">
      <Header />
      <main className="w-full max-w-2xl mx-auto flex-grow flex flex-col items-center justify-center p-4">
        <div className="w-full">
          {renderContent()}
        </div>
      </main>
      <footer className="text-center w-full py-4 text-light-text text-sm">
        <p>Built with React & Tailwind CSS</p>
      </footer>
    </div>
  );
};

export default App;