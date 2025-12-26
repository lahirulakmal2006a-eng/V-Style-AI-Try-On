
import React from 'react';
import { Language } from '../types';

interface ArchitectureDiagramProps {
  language: Language;
}

const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({ language }) => {
  const isSi = language === Language.SI;

  const t = {
    title: isSi ? "තාක්ෂණික ව්‍යුහය" : "Technical Architecture",
    desc: isSi 
      ? "අපගේ පද්ධතිය ඇඳුම් මාරු කිරීම සඳහා අති නවීන Generative AI භාවිතා කරයි. සාම්ප්‍රදායික මාදිලි සඳහා සංකීර්ණ පසුබිම් අවශ්‍ය වුවද, අපි ඉහළ ගුණාත්මක ප්‍රතිඵල සඳහා Gemini 2.5 භාවිතා කරමු."
      : "Our system leverages the latest in Generative AI for seamless garment transfer. While traditional models like VITON-HD or TryOnDiffusion require complex custom backends, we utilize Gemini 2.5 Flash Image for high-fidelity synthesis.",
    steps: [
      { num: "01", group: isSi ? "ඉදිරිපස අතුරුමුහුණත" : "FRONTEND", tech: "React & Tailwind", desc: isSi ? "ඡායාරූප ලබා ගැනීම සහ යෙදුම් තත්ත්වය කළමනාකරණය කරයි." : "Captures user photos and manages application state." },
      { num: "02", group: isSi ? "AI සම්බන්ධීකරණය" : "AI ORCHESTRATION", tech: "Google GenAI SDK", desc: isSi ? "Gemini API වෙත ආරක්ෂිතව දත්ත සම්ප්‍රේෂණය කරයි." : "Handles secure multipart requests to Gemini's endpoints." },
      { num: "03", group: isSi ? "AI එන්ජිම" : "AI ENGINE", tech: "Gemini 2.5 Flash Image", desc: isSi ? "ඇඳුම් බද්ධ කිරීම සහ රූප සැකසීම සිදු කරයි." : "Performs semantic segmentation and garment blending." }
    ],
    comparisonTitle: isSi ? "මාදිලි සංසන්දනය" : "Model Comparison",
    compareItems: [
      { name: "VITON-HD", text: isSi ? "ඉහළ ගුණාත්මක බවක් ඇතත් වෙනම Python මාදිලි කිහිපයක් අවශ්‍ය වේ." : "High fidelity but requires separate parsing and pose models." },
      { name: "TryOnDiffusion", text: isSi ? "විශිෂ්ට ප්‍රතිඵල ලබා දෙයි; නමුත් ඉතා ඉහළ පරිගණක පිරිවැයක් අවශ්‍ය වේ." : "State-of-the-art results but extremely high compute cost." },
      { name: "Gemini 2.5", text: isSi ? "සියල්ල එකම මාදිලියකින් සිදු වේ. ඉරියව් සහ ඇඳුම් හැඩ ගැන්වීම පහසුවෙන් කරයි." : "All-in-one vision model. Handles pose and warping implicitly." }
    ],
    stackTitle: isSi ? "නිර්දේශිත තාක්ෂණයන්" : "Stack Recommendation",
    stackItems: [
      { label: isSi ? "භාෂා" : "Languages", text: "TypeScript (Frontend), Python (Optional Backend)" },
      { label: isSi ? "යටිතල පහසුකම්" : "Infrastructure", text: "Serverless functions for API proxying" },
      { label: isSi ? "දර්ශන තාක්ෂණය" : "Computer Vision", text: "MediaPipe for client-side pose validation" }
    ]
  };

  return (
    <div className="space-y-12 py-10 animate-in fade-in duration-700">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-4">{t.title}</h2>
        <p className="text-slate-400 text-sm leading-relaxed">{t.desc}</p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-6 px-4">
        {t.steps.map((step, i) => (
          <React.Fragment key={i}>
            <div className={`glass-panel p-6 rounded-2xl w-full max-w-xs text-center border-l-4 ${i === 0 ? 'border-indigo-500' : i === 1 ? 'border-violet-500' : 'border-emerald-500'}`}>
              <div className="text-[10px] font-bold mb-2 opacity-60">{step.num}. {step.group}</div>
              <h3 className="font-semibold mb-2">{step.tech}</h3>
              <p className="text-xs text-slate-400">{step.desc}</p>
            </div>
            {i < 2 && (
              <div className="hidden md:block opacity-30">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="max-w-4xl mx-auto px-4 mt-12 space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h4 className="font-bold text-lg mb-4 text-indigo-300">{t.comparisonTitle}</h4>
            <ul className="space-y-3 text-sm">
              {t.compareItems.map((item, i) => (
                <li key={i}>
                  <span className="font-bold text-slate-200">{item.name}:</span> <span className="text-slate-400">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800">
            <h4 className="font-bold text-lg mb-4 text-violet-300">{t.stackTitle}</h4>
            <ul className="space-y-3 text-sm">
              {t.stackItems.map((item, i) => (
                <li key={i} className="text-slate-400">
                  <span className="font-bold text-slate-200">{item.label}:</span> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
