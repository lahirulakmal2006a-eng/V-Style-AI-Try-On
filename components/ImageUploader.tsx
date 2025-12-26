
import React, { useRef } from 'react';
import { Language } from '../types';

interface ImageUploaderProps {
  label: string;
  image: string | null;
  onImageSelect: (base64: string) => void;
  description: string;
  lang: Language;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ label, image, onImageSelect, description, lang }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const changeText = lang === Language.SI ? "ඡායාරූපය වෙනස් කරන්න" : "Change Photo";
  const clickText = lang === Language.SI ? "එක් කිරීමට ක්ලික් කරන්න" : "Click to upload";

  return (
    <div className="flex flex-col items-center">
      <div className="w-full flex justify-between items-center mb-2">
        <label className="text-sm font-semibold uppercase tracking-wider text-slate-400">{label}</label>
      </div>
      
      <div 
        onClick={() => fileInputRef.current?.click()}
        className={`relative w-full aspect-[3/4] rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all duration-300 overflow-hidden
          ${image ? 'border-indigo-500' : 'border-slate-700 hover:border-slate-500 bg-slate-900/50'}`}
      >
        {image ? (
          <>
            <img src={image} alt={label} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
              <span className="bg-white/10 backdrop-blur text-white text-xs font-bold py-2 px-4 rounded-full">{changeText}</span>
            </div>
          </>
        ) : (
          <div className="p-8 text-center">
            <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </div>
            <p className="text-sm font-medium text-slate-300">{clickText}</p>
            <p className="text-xs text-slate-500 mt-1">{description}</p>
          </div>
        )}
      </div>
      <input 
        ref={fileInputRef}
        type="file" 
        accept="image/*" 
        className="hidden" 
        onChange={handleFileChange}
      />
    </div>
  );
};

export default ImageUploader;
