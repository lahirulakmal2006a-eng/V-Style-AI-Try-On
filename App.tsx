
import React, { useState, useEffect } from 'react';
import { TryOnState, ViewMode, Language } from './types';
import { performTryOn } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import PythonPosePreview from './components/PythonPosePreview';
import GANBackendPreview from './components/GANBackendPreview';
import FlaskApiPreview from './components/FlaskApiPreview';
import PoseGuide from './components/PoseGuide';

const TRANSLATIONS = {
  [Language.EN]: {
    nav: { app: "Try-On App", arch: "Architecture", pose: "Pose", gan: "GAN", flask: "Flask API" },
    hero: { title: "Virtual Try-On", refined: "Refined", subtitle: "Transform your look instantly. Upload your photo and a garment to see how AI handles cloth physics and lighting integration." },
    uploader: { person: "1. Model (You)", personDesc: "Frontal view, standing straight", garment: "2. New Garment", garmentDesc: "The clothing item you want to try on", change: "Change Photo", click: "Click to upload" },
    actions: { generate: "Generate My Look", processing: "Processing...", reset: "Reset", save: "Save Image" },
    status: [
      "Analyzing body pose and proportions...",
      "Segmenting clothing boundaries...",
      "Warping garment to body shape...",
      "Synthesizing fabric textures...",
      "Matching lighting and shadows...",
      "Finalizing AI render..."
    ],
    info: { title: "AI Optimization", p1: "Removes existing clothes automatically.", p2: "Adapts fabric folds to your body pose.", p3: "Maintains original lighting environment." },
    footer: { rights: "© 2024 V-Style AI Try-On Labs. All rights reserved.", tech: "Engineered with Gemini 2.5 Vision for high-precision cloth synthesis." }
  },
  [Language.SI]: {
    nav: { app: "ඇප් එක", arch: "ව්‍යුහය", pose: "Pose", gan: "GAN", flask: "Flask API" },
    hero: { title: "අතථ්‍ය ඇඳුම් ඇඳ බැලීම", refined: "නවීකරණය කළ", subtitle: "ඔබේ පෙනුම ක්ෂණිකව වෙනස් කරන්න. ඔබේ ඡායාරූපයක් සහ ඇඳුමක් එක් කර AI මගින් ඇඳුමේ ස්වභාවය වෙනස් වන ආකාරය බලන්න." },
    uploader: { person: "1. නිරූපිකාව (ඔබ)", personDesc: "කෙලින් සිටගෙන සිටින ඡායාරූපයක්", garment: "2. නව ඇඳුම", garmentDesc: "ඔබට ඇඳ බැලීමට අවශ්‍ය ඇඳුම", change: "ඡායාරූපය වෙනස් කරන්න", click: "එක් කිරීමට ක්ලික් කරන්න" },
    actions: { generate: "මගේ පෙනුම සාදන්න", processing: "සැකසෙමින් පවතී...", reset: "නැවත මුල සිට", save: "ඡායාරූපය සුරකින්න" },
    status: [
      "ශරීර ඉරියව් විශ්ලේෂණය කරමින්...",
      "ඇඳුම් සීමා හඳුනා ගනිමින්...",
      "ඇඳුම ශරීරයට ගැලපෙන සේ සකසමින්...",
      "ඇඳුමේ ස්වභාවය නිර්මාණය කරමින්...",
      "ආලෝකය සහ සෙවනැලි ගැලපීම...",
      "අවසන් පෙනුම සකසමින්..."
    ],
    info: { title: "AI ප්‍රශස්තකරණය", p1: "පවතින ඇඳුම් ස්වයංක්‍රීයව ඉවත් කරයි.", p2: "ඉරියව්ව අනුව ඇඳුමේ රැළි සකසයි.", p3: "මුල් ඡායාරූපයේ ආලෝකය පවත්වා ගනී." },
    footer: { rights: "© 2024 V-Style AI Try-On Labs. සියලුම හිමිකම් ඇවිරිණි.", tech: "ඉහළ නිරවද්‍යතාවයකින් යුත් රෙදිපිළි සංශ්ලේෂණය සඳහා Gemini 2.5 Vision සමඟ නිපදවා ඇත." }
  }
};

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.EN);
  const [state, setState] = useState<TryOnState>({
    personImage: null,
    garmentImage: null,
    resultImage: null,
    isProcessing: false,
    error: null,
  });

  const [viewMode, setViewMode] = useState<ViewMode>(ViewMode.TRY_ON);
  const [loadingStep, setLoadingStep] = useState(0);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    let interval: any;
    if (state.isProcessing) {
      interval = setInterval(() => {
        setLoadingStep((prev) => (prev + 1) % t.status.length);
      }, 2500);
    } else {
      setLoadingStep(0);
    }
    return () => clearInterval(interval);
  }, [state.isProcessing, t.status.length]);

  const handlePersonSelect = (base64: string) => {
    setState(prev => ({ ...prev, personImage: base64, error: null }));
  };

  const handleGarmentSelect = (base64: string) => {
    setState(prev => ({ ...prev, garmentImage: base64, error: null }));
  };

  const startTryOn = async () => {
    if (!state.personImage || !state.garmentImage) return;
    setState(prev => ({ ...prev, isProcessing: true, error: null, resultImage: null }));
    try {
      const result = await performTryOn(state.personImage, state.garmentImage);
      setState(prev => ({ ...prev, resultImage: result, isProcessing: false }));
    } catch (err: any) {
      setState(prev => ({ ...prev, error: err.message, isProcessing: false }));
    }
  };

  const reset = () => {
    setState({
      personImage: null,
      garmentImage: null,
      resultImage: null,
      isProcessing: false,
      error: null,
    });
  };

  return (
    <div className="min-h-screen gradient-bg selection:bg-indigo-500/30">
      <nav className="sticky top-0 z-50 glass-panel border-b border-white/5 h-16 flex items-center px-6 md:px-12 justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold text-xl italic shadow-lg shadow-indigo-500/20">V</div>
          <span className="hidden md:inline font-bold tracking-tight text-xl">V-Style <span className="text-indigo-400">AI</span></span>
        </div>
        
        <div className="flex gap-2 md:gap-6 overflow-x-auto no-scrollbar py-2 px-4 max-w-[60%]">
          {[
            { mode: ViewMode.TRY_ON, label: t.nav.app },
            { mode: ViewMode.ARCHITECTURE, label: t.nav.arch },
            { mode: ViewMode.PYTHON_POSE, label: t.nav.pose },
            { mode: ViewMode.GAN_BACKEND, label: t.nav.gan },
            { mode: ViewMode.FLASK_API, label: t.nav.flask },
          ].map((item) => (
            <button 
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`whitespace-nowrap text-xs md:text-sm font-medium transition-colors ${viewMode === item.mode ? 'text-white underline underline-offset-8 decoration-2 decoration-indigo-500' : 'text-slate-400 hover:text-white'}`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1 bg-white/5 p-1 rounded-full border border-white/10 shadow-lg">
          <button 
            onClick={() => setLanguage(Language.EN)}
            className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all duration-300 ${language === Language.EN ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'text-slate-400 hover:text-slate-200'}`}
          >
            EN
          </button>
          <button 
            onClick={() => setLanguage(Language.SI)}
            className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all duration-300 ${language === Language.SI ? 'bg-indigo-600 text-white shadow-[0_0_15px_rgba(79,70,229,0.4)]' : 'text-slate-400 hover:text-slate-200'}`}
          >
            SI
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-8 md:py-16">
        {viewMode === ViewMode.TRY_ON && (
          <div className="px-4 animate-in fade-in duration-700">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
                {t.hero.title} <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400 text-glow">{t.hero.refined}</span>
              </h1>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
                {t.hero.subtitle}
              </p>
            </div>

            <PoseGuide language={language} />

            <div className="grid lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
                <ImageUploader 
                  label={t.uploader.person} 
                  description={t.uploader.personDesc}
                  image={state.personImage} 
                  onImageSelect={handlePersonSelect} 
                  lang={language}
                />
                <ImageUploader 
                  label={t.uploader.garment} 
                  description={t.uploader.garmentDesc}
                  image={state.garmentImage} 
                  onImageSelect={handleGarmentSelect} 
                  lang={language}
                />
              </div>

              <div className="glass-panel p-8 rounded-3xl sticky top-24 shadow-2xl border-white/10">
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {t.info.title}
                    </h3>
                    <ul className="text-sm text-slate-400 space-y-3">
                      <li className="flex items-start gap-2">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span>{t.info.p1}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span>{t.info.p2}</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-indigo-500 font-bold">•</span>
                        <span>{t.info.p3}</span>
                      </li>
                    </ul>
                  </div>

                  <button
                    disabled={!state.personImage || !state.garmentImage || state.isProcessing}
                    onClick={startTryOn}
                    className={`w-full py-4 rounded-xl font-bold text-lg transition-all active:scale-[0.98] relative overflow-hidden group
                      ${(!state.personImage || !state.garmentImage || state.isProcessing)
                        ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-[0_0_20px_rgba(79,70,229,0.3)]'}`}
                  >
                    {state.isProcessing ? (
                      <div className="flex flex-col items-center py-1">
                        <span className="flex items-center justify-center gap-3">
                          <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          {t.actions.processing}
                        </span>
                        <span className="text-[10px] mt-2 font-normal text-indigo-200 animate-pulse tracking-wide">
                          {t.status[loadingStep]}
                        </span>
                      </div>
                    ) : (
                      <>
                        <span className="relative z-10">{t.actions.generate}</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform" />
                      </>
                    )}
                  </button>

                  {state.error && (
                    <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-start gap-3 animate-shake">
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                      {state.error}
                    </div>
                  )}

                  {state.resultImage && (
                    <div className="space-y-4 pt-4 border-t border-white/10 animate-in slide-in-from-top-4 duration-700">
                      <div className="rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] ring-1 ring-white/10 group relative">
                        <img src={state.resultImage} alt="Try-On Result" className="w-full transition-transform duration-700 group-hover:scale-105" />
                      </div>
                      <div className="flex gap-3">
                        <a 
                          href={state.resultImage} 
                          download="ai-tryon-result.png"
                          className="flex-1 py-3 bg-white/5 hover:bg-white/10 rounded-xl text-center text-xs font-bold transition-all border border-white/5 active:scale-95"
                        >
                          {t.actions.save}
                        </a>
                        <button 
                          onClick={reset}
                          className="px-6 py-3 bg-slate-800 hover:bg-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-700 active:scale-95"
                        >
                          {t.actions.reset}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {viewMode === ViewMode.ARCHITECTURE && <ArchitectureDiagram language={language} />}
        {viewMode === ViewMode.PYTHON_POSE && <PythonPosePreview language={language} />}
        {viewMode === ViewMode.GAN_BACKEND && <GANBackendPreview language={language} />}
        {viewMode === ViewMode.FLASK_API && <FlaskApiPreview language={language} />}
      </main>

      <footer className="py-12 px-6 border-t border-white/5 text-center text-slate-500 text-sm">
        <p>{t.footer.rights}</p>
        <p className="mt-2 italic opacity-60">{t.footer.tech}</p>
      </footer>

      <style>{`
        @keyframes shimmer { 100% { transform: translateX(100%); } }
        .text-glow { text-shadow: 0 0 20px rgba(129, 140, 248, 0.4); }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .animate-shake { animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both; }
        @keyframes shake {
          10%, 90% { transform: translate3d(-1px, 0, 0); }
          20%, 80% { transform: translate3d(2px, 0, 0); }
          30%, 50%, 70% { transform: translate3d(-4px, 0, 0); }
          40%, 60% { transform: translate3d(4px, 0, 0); }
        }
      `}</style>
    </div>
  );
};

export default App;
