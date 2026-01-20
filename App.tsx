
import React, { useState, useRef, useEffect } from 'react';
import { analyzeComment } from './services/geminiService';
import { AnalysisResult, AppStatus } from './types';
import { AnalysisCard } from './components/AnalysisCard';

const App: React.FC = () => {
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Ref for the results section to enable auto-scroll
  const resultsRef = useRef<HTMLDivElement>(null);

  // Trigger auto-scroll when analysis is successful
  useEffect(() => {
    if (status === AppStatus.SUCCESS && result && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [status, result]);

  const handleAnalyze = async () => {
    if (!comment.trim()) return;

    setStatus(AppStatus.LOADING);
    setError(null);

    try {
      const data = await analyzeComment(comment);
      setResult(data);
      setStatus(AppStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('Ndodhi një gabim gjatë analizimit të komentit. Ju lutem provoni përsëri.');
      setStatus(AppStatus.ERROR);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.komentIPermiresuar);
      alert('Komenti u kopjua në clipboard!');
    }
  };

  const themeColor = '#9ebdd2';

  return (
    <div className="min-h-screen bg-slate-50 pb-12">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div 
              className="text-white p-2 rounded-lg" 
              style={{ backgroundColor: themeColor }}
            >
              <i className="fas fa-feather-alt"></i>
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">Komento Shqip</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <span className="hover:text-[#9ebdd2] cursor-pointer transition-colors">Gramatika</span>
            <span className="hover:text-[#9ebdd2] cursor-pointer transition-colors">Morfologjia</span>
            <span className="hover:text-[#9ebdd2] cursor-pointer transition-colors">Etika</span>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 mt-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            Përmirëso Komentet e Tua në Shqip
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Shkruaj komente të sakta, të qarta dhe të respektueshme. Ne të ndihmojmë të gjesh fjalët e duhura për çdo video.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <label htmlFor="comment" className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">
                Koment i ri
              </label>
              <textarea
                id="comment"
                className="w-full h-40 p-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-[#9ebdd2] transition-all outline-none resize-none text-slate-800"
                placeholder="Shkruaj komentin tënd këtu..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <button
                onClick={handleAnalyze}
                disabled={status === AppStatus.LOADING || !comment.trim()}
                className="w-full mt-4 text-white font-bold py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:opacity-90 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 shadow-lg shadow-slate-200"
                style={{ backgroundColor: themeColor }}
              >
                {status === AppStatus.LOADING ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Duke analizuar...
                  </>
                ) : (
                  <>
                    <i className="fas fa-magic"></i>
                    Analizo & Përmirëso
                  </>
                )}
              </button>

              <div className="mt-8">
                <h4 className="font-bold text-slate-800 text-sm mb-3 uppercase tracking-wider">Këshilla të Shpejta</h4>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex gap-2">
                    <i className="fas fa-check-circle text-emerald-500 mt-0.5"></i>
                    Përdor gjithmonë pikësimin e saktë.
                  </li>
                  <li className="flex gap-2">
                    <i className="fas fa-check-circle text-emerald-500 mt-0.5"></i>
                    Shmange gjuhën ofenduese.
                  </li>
                  <li className="flex gap-2">
                    <i className="fas fa-check-circle text-emerald-500 mt-0.5"></i>
                    Ki kujdes me kohët e foljeve.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2 scroll-mt-24" ref={resultsRef}>
            {status === AppStatus.IDLE && (
              <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center">
                <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mb-4">
                  <i className="fas fa-comment-dots text-slate-300 text-3xl"></i>
                </div>
                <h3 className="text-xl font-bold text-slate-400">Gati për të filluar?</h3>
                <p className="text-slate-400 mt-2">Vendos një koment në të majtë për të parë analizën tonë.</p>
              </div>
            )}

            {status === AppStatus.ERROR && (
              <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl text-center">
                <i className="fas fa-exclamation-triangle text-rose-500 text-3xl mb-3"></i>
                <p className="text-rose-700 font-medium">{error}</p>
                <button onClick={handleAnalyze} className="mt-4 text-rose-600 font-bold underline">Provo përsëri</button>
              </div>
            )}

            {status === AppStatus.SUCCESS && result && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="grid md:grid-cols-3 gap-4">
                  <AnalysisCard
                    title="Gramatika"
                    status={result.gramatika.status}
                    explanation={result.gramatika.shpjegimi}
                    icon="fas fa-pen-nib"
                    colorClass="bg-[#9ebdd2]/10"
                  />
                  <AnalysisCard
                    title="Morfologjia"
                    status={result.morfologjia.status}
                    explanation={result.morfologjia.shpjegimi}
                    icon="fas fa-dna"
                    colorClass="bg-purple-50/50"
                  />
                  <AnalysisCard
                    title="Etika"
                    status={result.etika.status}
                    explanation={result.etika.shpjegimi}
                    icon="fas fa-heart"
                    colorClass="bg-rose-50/50"
                  />
                </div>

                <div 
                  className="bg-white p-8 rounded-2xl shadow-md border relative"
                  style={{ borderColor: `${themeColor}44` }}
                >
                  <div 
                    className="absolute top-0 left-8 -translate-y-1/2 text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest"
                    style={{ backgroundColor: themeColor }}
                  >
                    Koment i Përmirësuar
                  </div>
                  <div className="text-xl text-slate-800 leading-relaxed font-medium italic">
                    "{result.komentIPermiresuar}"
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={copyToClipboard}
                      className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 px-6 rounded-lg transition-all flex items-center gap-2"
                    >
                      <i className="fas fa-copy"></i>
                      Kopjo Komentin
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-200 py-10 bg-white">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-60">
            <i className="fas fa-feather-alt" style={{ color: themeColor }}></i>
            <span className="font-bold">Dëshmorët e Lirisë</span>
          </div>
          <div className="text-sm text-slate-400">
            © {new Date().getFullYear()} - Krijuar për arsimimin e brezit të ri.
          </div>
          <div className="flex gap-4">
            <a 
              href="https://www.instagram.com/komento.shqip?igsh=bnJxMGlyMTI4OWRo&utm_source=qr" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-[#9ebdd2] transition-colors text-xl"
            >
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
