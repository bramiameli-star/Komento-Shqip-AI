
import React from 'react';

interface AnalysisCardProps {
  title: string;
  status: string;
  explanation: string;
  icon: string;
  colorClass: string;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ title, status, explanation, icon, colorClass }) => {
  const isCorrect = status.includes('✔️');
  const isIncorrect = status.includes('❌');
  const isWarning = status.includes('⚠️');

  const getStatusStyles = () => {
    if (isCorrect) return { color: '#00b300', backgroundColor: '#f0fff4', borderColor: '#c6f6d5' };
    if (isIncorrect) return { color: '#ff0000', backgroundColor: '#fff5f5', borderColor: '#fed7d7' };
    if (isWarning) return { color: '#b7791f', backgroundColor: '#fffff0', borderColor: '#fefcbf' };
    return { color: '#4a5568', backgroundColor: '#f7fafc', borderColor: '#edf2f7' };
  };

  const statusStyle = getStatusStyles();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col h-full">
      <div className={`p-4 border-b flex items-center gap-3 ${colorClass}`}>
        <i className={`${icon} text-lg`}></i>
        <h3 className="font-bold text-slate-800 uppercase tracking-wider text-sm">{title}</h3>
      </div>
      <div className="p-5 flex-grow">
        <div 
          className="inline-block px-3 py-1 rounded-full text-sm font-semibold mb-4 border"
          style={statusStyle}
        >
          {status}
        </div>
        <p className="text-slate-600 leading-relaxed text-sm">
          {explanation}
        </p>
      </div>
    </div>
  );
};
