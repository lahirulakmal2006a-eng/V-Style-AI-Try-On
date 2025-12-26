
import React from 'react';
import { Language } from '../types';

interface PoseGuideProps {
  language: Language;
}

const PoseGuide: React.FC<PoseGuideProps> = ({ language }) => {
  const isSi = language === Language.SI;

  const content = {
    title: isSi ? "නිවැරදි ප්‍රතිඵල සඳහා රහස" : "The Secret to Perfect Try-On",
    subtitle: isSi 
      ? "ඔබේ ඉරියව්ව සරල සහ පැහැදිලි වන විට AI වඩාත් හොඳින් ක්‍රියා කරයි. ඉහත රූපයේ පරිදි සිට ගැනීමෙන් ඇඳුම ශරීරයට නිවැරදිව ගැලපේ." 
      : "AI works best when your pose is simple and neutral. Mimicking the photo above ensures the clothing wraps accurately around your body shape.",
    targetPose: isSi ? "ඉලක්කගත ඉරියව්ව" : "Target Pose",
    points: [
      isSi ? "කෙලින් සිටගන්න" : "Stand Straight",
      isSi ? "අත් දෙපසට තබාගන්න" : "Arms at Sides",
      isSi ? "සරල පසුබිම" : "Plain Background",
      isSi ? "ශරීරයට ගැලපෙන ඇඳුම්" : "Tight Clothing"
    ]
  };

  return (
    <div className="glass-panel p-6 rounded-3xl mb-8 border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-transparent animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <div className="w-full md:w-1/3 flex justify-center">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative bg-slate-900 ring-1 ring-white/10 rounded-2xl p-4 flex flex-col items-center">
              <svg className="w-24 h-48 text-indigo-400" viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="25" r="12" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity="0.1"/>
                <path d="M50 37V85" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                <path d="M50 45L30 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                <path d="M50 45L70 80" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                <path d="M50 85L40 140" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                <path d="M50 85L60 140" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                <path d="M40 140L40 185" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
                <path d="M60 140L60 185" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
              <div className="mt-4 px-3 py-1 bg-indigo-500/20 rounded-full border border-indigo-500/30">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 italic">{content.targetPose}</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="flex-1 space-y-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-xs">!</span>
            {content.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed">
            {content.subtitle}
          </p>
          <div className="grid grid-cols-2 gap-4">
            {content.points.map((point, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                <div className="w-8 h-8 rounded-lg bg-indigo-600/20 flex items-center justify-center">
                  <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
                <span className="text-xs font-semibold text-slate-200">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PoseGuide;
