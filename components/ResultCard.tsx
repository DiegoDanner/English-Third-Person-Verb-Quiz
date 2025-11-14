import React from 'react';

interface ResultCardProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

const ResultCard: React.FC<ResultCardProps> = ({ score, totalQuestions, onRestart }) => {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  let message = '';
  if (percentage === 100) {
    message = 'Perfect Score! You\'re a grammar master!';
  } else if (percentage >= 80) {
    message = 'Excellent work! You really know your stuff.';
  } else if (percentage >= 50) {
    message = 'Good job! A little more practice and you\'ll be perfect.';
  } else {
    message = 'Keep practicing! You\'ll get there.';
  }

  return (
    <div className="bg-light-bg p-8 rounded-2xl shadow-lg border border-slate-700 text-center animate-fade-in">
      <h2 className="text-3xl font-bold text-primary mb-4">Quiz Complete!</h2>
      <p className="text-lg text-light-text mb-6">{message}</p>
      
      <div className="my-8">
        <p className="text-5xl font-bold text-dark-text">{score} / {totalQuestions}</p>
        <p className="text-xl font-semibold text-secondary mt-2">{percentage}%</p>
      </div>
      
      <button
        onClick={onRestart}
        className="w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-sky-600 focus:outline-none focus:ring-4 focus:ring-sky-400 transition-all duration-300 ease-in-out transform hover:scale-105"
      >
        Try Again
      </button>
    </div>
  );
};

export default ResultCard;