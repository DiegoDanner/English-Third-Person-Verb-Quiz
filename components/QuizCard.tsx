import React, { useState, useEffect, useRef } from 'react';
import type { Question } from '../types';
import Tooltip from './Tooltip';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (isCorrect: boolean) => void;
  onNext: () => void;
}

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
);

const CrossIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
);

interface TooltipState {
  content: string;
  top: number;
  left: number;
}

const QuizCard: React.FC<QuizCardProps> = ({ question, questionNumber, totalQuestions, onAnswer, onNext }) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);
  const hoverTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setIsSubmitted(false);
    setIsCorrect(null);
    setUserAnswer('');
    setTooltip(null);

    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, [question]);
  
  const handleCheckAnswer = () => {
    if (userAnswer.trim() === '') return;
    const correct = userAnswer.trim().toLowerCase() === question.answer.toLowerCase();
    setIsCorrect(correct);
    setIsSubmitted(true);
    onAnswer(correct);
    setTooltip(null); 
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (isSubmitted) return;
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    const targetElement = e.currentTarget;
    hoverTimeoutRef.current = window.setTimeout(() => {
      const rect = targetElement.getBoundingClientRect();
      setTooltip({
        content: question.translation,
        top: rect.bottom + window.scrollY + 5,
        left: rect.left + window.scrollX + rect.width / 2,
      });
    }, 2000);
  };

  const handleMouseLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
    setTooltip(null);
  };
  
  const renderSentencePart = (part: string) => {
    if (!part) return null;
    return part.trim().split(' ').map((word, index) => (
      <span
        key={index}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="cursor-pointer"
      >
        {word}{' '}
      </span>
    ));
  }
  
  const sentenceParts = question.sentence.split('___');

  // Feedback styles
  const feedbackBgColor = isCorrect ? 'bg-green-900/50' : 'bg-red-900/50';
  const feedbackTextColor = isCorrect ? 'text-green-300' : 'text-red-300';
  const feedbackBorderColor = isCorrect ? 'border-green-500' : 'border-red-500';
  
  // Button styles
  const buttonColor = isSubmitted ? 'bg-primary' : 'bg-primary';
  const buttonHoverColor = isSubmitted ? 'hover:bg-sky-600' : 'hover:bg-sky-600';

  // Dropdown styles
  const dropdownBorderColor = isSubmitted 
    ? (isCorrect ? 'border-green-500' : 'border-red-500')
    : 'border-primary';

  return (
    <>
      {tooltip && <Tooltip content={tooltip.content} top={tooltip.top} left={tooltip.left} />}
      <div className="bg-light-bg p-8 rounded-2xl shadow-lg border border-slate-700 w-full">
        <div className="mb-6">
          <p className="text-sm text-light-text">Question {questionNumber} of {totalQuestions}</p>
          <div className="w-full bg-slate-700 rounded-full h-2.5 mt-2">
            <div className="bg-secondary h-2.5 rounded-full" style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}></div>
          </div>
        </div>
        
        <div className="bg-dark-bg p-6 rounded-lg mb-6 text-xl md:text-2xl text-dark-text text-center leading-relaxed">
          <span>{renderSentencePart(sentenceParts[0])}</span>
          <div className="inline-block mx-2 align-middle">
            <select
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              disabled={isSubmitted}
              aria-label="Select the correct verb form"
              className={`bg-light-bg px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition duration-200 disabled:bg-slate-700 disabled:opacity-75 font-semibold text-primary ${dropdownBorderColor}`}
            >
              <option value="" disabled>({question.verb})</option>
              {question.options.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          <span>{sentenceParts[1] && renderSentencePart(sentenceParts[1])}</span>
        </div>

        <div className="flex justify-center">
          <button
            onClick={isSubmitted ? onNext : handleCheckAnswer}
            disabled={!userAnswer && !isSubmitted}
            className={`w-full sm:w-auto px-8 py-3 text-white font-bold rounded-lg transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-sky-400 disabled:bg-slate-600 disabled:cursor-not-allowed ${buttonColor} ${buttonHoverColor} ${isSubmitted ? 'hover:scale-105' : ''}`}
          >
            {isSubmitted ? 'Next' : 'Check'}
          </button>
        </div>

        {isSubmitted && (
          <div className={`mt-6 p-4 rounded-lg border ${feedbackBorderColor} ${feedbackBgColor} ${feedbackTextColor} flex items-center gap-4 animate-fade-in`}>
            {isCorrect ? <CheckIcon className="w-6 h-6"/> : <CrossIcon className="w-6 h-6"/>}
            <div>
              <p className="font-bold">{isCorrect ? 'Correct!' : 'Not quite...'}</p>
              {!isCorrect && <p>The correct answer is: <span className="font-bold">{question.answer}</span></p>}
              <p className="text-sm mt-1">{question.rule}</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default QuizCard;