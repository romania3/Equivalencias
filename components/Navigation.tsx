
import React from 'react';
import { ArrowLeftIcon, ArrowRightIcon } from './Icons';

interface NavigationProps {
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ currentSlide, totalSlides, onPrev, onNext, isFirst, isLast }) => {
  const buttonBaseClasses = "px-4 py-2 rounded-lg flex items-center justify-center gap-2 font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900";
  const enabledClasses = "bg-slate-700 hover:bg-slate-600 text-slate-200 focus:ring-teal-400";
  const disabledClasses = "bg-slate-800 text-slate-500 cursor-not-allowed";

  return (
    <footer className="sticky bottom-0 w-full bg-slate-800/80 backdrop-blur-sm border-t border-slate-700 p-4">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <button 
          onClick={onPrev} 
          disabled={isFirst}
          className={`${buttonBaseClasses} ${isFirst ? disabledClasses : enabledClasses}`}
          aria-label="Previous Slide"
        >
          <ArrowLeftIcon />
          Anterior
        </button>
        <div className="font-mono text-slate-300">
          {currentSlide} / {totalSlides}
        </div>
        <button 
          onClick={onNext} 
          disabled={isLast}
          className={`${buttonBaseClasses} ${isLast ? disabledClasses : enabledClasses}`}
          aria-label="Next Slide"
        >
          Próxima
          <ArrowRightIcon />
        </button>
      </div>
    </footer>
  );
};

export default Navigation;
