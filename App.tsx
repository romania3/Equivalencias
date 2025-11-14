import React, { useState, useCallback, useEffect } from 'react';
import { QUESTIONS } from './constants';
import Slide from './components/Slide';
import Navigation from './components/Navigation';
import TipsPanel from './components/TipsPanel';

// For TypeScript to recognize the libraries loaded from CDN
declare global {
  interface Window {
    jspdf: any;
    html2canvas: any;
  }
}

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const totalSlides = QUESTIONS.length;

  const goToNext = useCallback(() => {
    setCurrentSlide(prev => Math.min(prev + 1, totalSlides - 1));
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setCurrentSlide(prev => Math.max(prev - 1, 0));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'ArrowRight') {
        goToNext();
      } else if (event.key === 'ArrowLeft') {
        goToPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNext, goToPrev]);

  useEffect(() => {
    if (!isGeneratingPdf) return;

    const generatePdf = async () => {
      try {
        const { jsPDF } = window.jspdf;
        const html2canvas = window.html2canvas;

        const pdfContainer = document.getElementById('pdf-render-container');
        if (!pdfContainer) {
          throw new Error("PDF render container not found");
        }
        
        // Let react render the hidden slides
        await new Promise(resolve => setTimeout(resolve, 500));

        const slideElements = pdfContainer.querySelectorAll('.pdf-slide-wrapper') as NodeListOf<HTMLElement>;
        
        const pdf = new jsPDF({
          orientation: 'landscape',
          unit: 'mm',
          format: 'a4',
        });
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        for (let i = 0; i < slideElements.length; i++) {
          const element = slideElements[i];
          const canvas = await html2canvas(element, { scale: 2, useCORS: true, backgroundColor: '#0f172a' }); // bg-slate-900
          const imgData = canvas.toDataURL('image/png');
          
          const imgProps = pdf.getImageProperties(imgData);
          const imgRatio = imgProps.width / imgProps.height;
          const pdfRatio = pdfWidth / pdfHeight;

          let finalWidth, finalHeight;
          if (imgRatio > pdfRatio) {
              finalWidth = pdfWidth;
              finalHeight = pdfWidth / imgRatio;
          } else {
              finalHeight = pdfHeight;
              finalWidth = pdfHeight * imgRatio;
          }

          const x = (pdfWidth - finalWidth) / 2;
          const y = (pdfHeight - finalHeight) / 2;

          if (i > 0) {
            pdf.addPage();
          }
          pdf.addImage(imgData, 'PNG', x, y, finalWidth, finalHeight);
        }
        
        pdf.save('apresentacao-questoes-rlm.pdf');
      } catch (error) {
        console.error("Failed to generate PDF", error);
        alert("Ocorreu um erro ao gerar o PDF. Por favor, tente novamente.");
      } finally {
        setIsGeneratingPdf(false);
      }
    };

    generatePdf();
  }, [isGeneratingPdf]);


  return (
    <>
      <div className="flex flex-col h-screen font-sans text-slate-200 bg-slate-900">
        <header className="p-4 flex flex-col md:flex-row justify-between items-center border-b border-slate-700 shadow-lg bg-slate-800 flex-shrink-0">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <h1 className="text-2xl font-bold text-teal-400">Revisão: Equivalências Lógicas</h1>
            <p className="text-sm text-slate-400">Use as setas do teclado para navegar</p>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsGeneratingPdf(true)}
              disabled={isGeneratingPdf}
              className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg font-semibold text-white transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-indigo-400 disabled:bg-indigo-800 disabled:cursor-wait"
            >
              {isGeneratingPdf ? 'Gerando PDF...' : 'Gerar Apresentação (PDF)'}
            </button>
          </div>
        </header>
        <main className="flex-grow flex flex-col lg:flex-row items-start justify-center p-4 md:p-8 gap-8 overflow-y-auto">
          <div className="w-full lg:flex-1 flex items-start justify-center">
            <Slide 
              key={QUESTIONS[currentSlide].id} 
              question={QUESTIONS[currentSlide]}
              slideNumber={currentSlide + 1}
            />
          </div>
          <aside className="w-full lg:w-96 lg:max-w-sm xl:max-w-md flex-shrink-0 animate-fade-in">
            <TipsPanel />
          </aside>
        </main>
        <Navigation 
          currentSlide={currentSlide + 1}
          totalSlides={totalSlides}
          onNext={goToNext}
          onPrev={goToPrev}
          isFirst={currentSlide === 0}
          isLast={currentSlide === totalSlides - 1}
        />
      </div>
      
      {/* Hidden container for rendering slides for PDF generation */}
      {isGeneratingPdf && (
         <div id="pdf-render-container" style={{ position: 'absolute', left: '-9999px', top: 0, zIndex: -1 }}>
          {QUESTIONS.flatMap((q, index) => [
            // Slide 1: Question Only
            <div key={`${q.id}-question`} className="pdf-slide-wrapper" style={{ width: '1100px', height: '700px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Slide question={q} slideNumber={index + 1} isPdfMode={true} showAnswerOverride={false} />
            </div>,
            // Slide 2: Question with Answer
            <div key={`${q.id}-answer`} className="pdf-slide-wrapper" style={{ width: '1100px', height: '700px', padding: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Slide question={q} slideNumber={index + 1} isPdfMode={true} showAnswerOverride={true} />
            </div>
          ])}
        </div>
      )}
    </>
  );
}