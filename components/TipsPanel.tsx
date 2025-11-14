import React, { useState } from 'react';
import { TIPS } from '../tips';
import { ChevronDownIcon, LightbulbIcon } from './Icons';

const TipsPanel: React.FC = () => {
  const [openAccordion, setOpenAccordion] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenAccordion(openAccordion === index ? null : index);
  };

  return (
    <div className="bg-slate-800 rounded-xl shadow-2xl w-full h-full flex flex-col max-h-[85vh]">
      <header className="p-4 border-b border-slate-700 flex items-center gap-3 flex-shrink-0">
        <LightbulbIcon />
        <h2 id="tips-panel-title" className="text-xl font-bold text-teal-400">
          Dicas e Macetes
        </h2>
      </header>
      <main className="p-6 overflow-y-auto">
        <div className="space-y-4">
          {TIPS.map((tip, index) => (
            <div key={index} className="bg-slate-900 rounded-lg overflow-hidden">
              <h3>
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex justify-between items-center p-4 text-left font-semibold text-slate-200 hover:bg-slate-700/50 transition-colors"
                  aria-expanded={openAccordion === index}
                >
                  <span>{tip.title}</span>
                  <ChevronDownIcon className={`w-5 h-5 transition-transform duration-300 ${openAccordion === index ? 'rotate-180' : ''}`} />
                </button>
              </h3>
              {openAccordion === index && (
                <div className="p-4 border-t border-slate-700 bg-slate-900/50 animate-fade-in-fast">
                  <ul className="list-disc list-inside space-y-2 text-slate-300 prose prose-invert max-w-none">
                    {tip.content.map((item, itemIndex) => (
                      <li key={itemIndex} dangerouslySetInnerHTML={{ __html: item.replace(/¬/g, '<code class="text-red-400 bg-slate-700 px-1 rounded">¬</code>').replace(/→/g, '<code class="text-blue-400 bg-slate-700 px-1 rounded">→</code>').replace(/∨/g, '<code class="text-yellow-400 bg-slate-700 px-1 rounded">∨</code>').replace(/∧/g, '<code class="text-purple-400 bg-slate-700 px-1 rounded">∧</code>').replace(/⇔/g, '<code class="text-green-400 bg-slate-700 px-1 rounded">⇔</code>') }} />
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default TipsPanel;