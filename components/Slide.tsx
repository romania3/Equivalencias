import React, { useState } from 'react';
import { Question } from '../types';

interface SlideProps {
  question: Question;
  slideNumber: number;
  isPdfMode?: boolean;
  showAnswerOverride?: boolean;
}

const getOptionLabel = (index: number) => String.fromCharCode(65 + index); // A, B, C...

const Slide: React.FC<SlideProps> = ({ question, slideNumber, isPdfMode = false, showAnswerOverride }) => {
  const [showAnswer, setShowAnswer] = useState(false);

  // Prop takes precedence for PDF generation, otherwise use internal state
  const isAnswerVisible = showAnswerOverride !== undefined ? showAnswerOverride : showAnswer;

  const toggleAnswer = () => setShowAnswer(!showAnswer);
  
  const getOptionClassName = (optionLabel: string) => {
    if (!isAnswerVisible) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (optionLabel === question.answer) {
      return 'bg-green-600/80 ring-2 ring-green-400';
    }
    return 'bg-slate-700';
  };

  return (
    <div className="w-full max-w-4xl bg-slate-800 rounded-xl shadow-2xl p-6 md:p-8 flex flex-col gap-6 animate-fade-in">
      <div>
        <p className="text-sm text-teal-400 font-semibold mb-1">Questão {slideNumber}</p>
        <p className="text-xs text-slate-400">{question.header}</p>
      </div>
      
      <div className="prose prose-invert max-w-none text-slate-300">
        {question.statement.split('\n').map((line, index) => (
            <p key={index} className="text-lg">{line}</p>
        ))}
      </div>

      <div className="flex flex-col gap-3">
        {question.options.map((option, index) => {
          const optionLabel = getOptionLabel(index);
          return (
            <div
              key={index}
              className={`flex items-start gap-4 p-4 rounded-lg transition-all duration-300 ${getOptionClassName(optionLabel)}`}
            >
              <div className="flex-shrink-0 w-6 h-6 bg-slate-900 rounded-md flex items-center justify-center font-bold text-teal-400">
                {optionLabel}
              </div>
              <p className="flex-grow text-slate-200">{option}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
        {!isPdfMode && (
          <button
            onClick={toggleAnswer}
            className="w-full sm:w-auto px-6 py-2 bg-teal-600 hover:bg-teal-500 rounded-lg font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-teal-400"
          >
            {showAnswer ? 'Esconder Gabarito' : 'Mostrar Gabarito'}
          </button>
        )}
        {isAnswerVisible && (
          <div className={`bg-slate-700/50 px-4 py-2 rounded-lg text-center ${isPdfMode ? 'ml-auto' : ''}`}>
            <span className="text-sm text-slate-400 mr-2">Gabarito:</span>
            <span className="font-bold text-2xl text-green-400">{question.answer}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Slide;