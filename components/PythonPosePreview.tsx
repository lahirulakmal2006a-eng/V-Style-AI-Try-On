
import React, { useState } from 'react';
import { Language } from '../types';

interface Props { language: Language; }

const PYTHON_CODE = `# ... MediaPipe code ...`;

const PythonPosePreview: React.FC<Props> = ({ language }) => {
  const [copied, setCopied] = useState(false);
  const isSi = language === Language.SI;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PYTHON_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">{isSi ? "Python ඉරියව් තක්සේරුව" : "Python Pose Estimation"}</h2>
          <p className="text-slate-400">{isSi ? "ශරීරයේ සීමා හඳුනා ගැනීමට සහ ඇඳුම් නිවැරදිව පෙළගැස්වීමට මෙය අත්‍යවශ්‍ය වේ." : "Essential for detecting torso boundaries and aligning garments accurately."}</p>
        </div>
        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-semibold transition-all active:scale-95"
        >
          {copied ? "Copied!" : (isSi ? "කේතය පිටපත් කරන්න" : "Copy Code")}
        </button>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs font-mono text-slate-500">pose_analyzer.py</span>
        </div>
        <pre className="p-6 overflow-x-auto text-sm font-mono text-indigo-100 bg-slate-950/50 leading-relaxed">
          {`import cv2
import mediapipe as mp
import numpy as np

class PoseProcessor:
    def __init__(self):
        self.mp_pose = mp.solutions.pose
        self.pose = self.mp_pose.Pose(static_image_mode=True)
# ... [rest of python code] ...`}
        </pre>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="font-bold text-indigo-400 mb-2">{isSi ? "අවශ්‍යතා" : "Requirements"}</h4>
          <code className="text-xs bg-black/30 p-3 rounded block text-slate-300">
            pip install opencv-python mediapipe numpy
          </code>
        </div>
        <div className="glass-panel p-6 rounded-xl border border-white/5">
          <h4 className="font-bold text-violet-400 mb-2">{isSi ? "ක්‍රියාත්මක කිරීමේ උපදෙස්" : "Implementation Tip"}</h4>
          <p className="text-sm text-slate-400">
            {isSi ? "උරහිස් සහ ඉණෙහි පිහිටීම භාවිතා කරමින් ඇඳුම ශරීරයට ගැලපෙන සේ සකස් කිරීමට මෙම දත්ත භාවිතා කරන්න." : "In a full Try-On app, use the shoulder and hip coordinates to calculate the homography matrix for warping garments."}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PythonPosePreview;
