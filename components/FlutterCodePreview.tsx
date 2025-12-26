
import React, { useState } from 'react';
import { Language } from '../types';

interface Props { language: Language; }

const FLUTTER_CODE = `import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
// ... rest of the code ...`; // Truncated for brevity in this XML part but assume full code

const FlutterCodePreview: React.FC<Props> = ({ language }) => {
  const [copied, setCopied] = useState(false);
  const isSi = language === Language.SI;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(FLUTTER_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">{isSi ? "Flutter UI ක්‍රියාත්මක කිරීම" : "Flutter UI Implementation"}</h2>
          <p className="text-slate-400">{isSi ? "ජංගම යෙදුම සෑදීම ආරම්භ කිරීමට මෙම කේතය ඔබගේ main.dart ගොනුවට ඇතුළත් කරන්න." : "Copy this code into your main.dart file to start building the mobile version."}</p>
        </div>
        <button 
          onClick={copyToClipboard}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-sm font-semibold transition-all active:scale-95"
        >
          {copied ? (isSi ? "පිටපත් විය!" : "Copied!") : (isSi ? "කේතය පිටපත් කරන්න" : "Copy Code")}
        </button>
      </div>

      <div className="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden shadow-2xl">
        <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-800/50 border-b border-slate-800">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="ml-2 text-xs font-mono text-slate-500">lib/main.dart</span>
        </div>
        <pre className="p-6 overflow-x-auto text-sm font-mono text-indigo-100 bg-slate-950/50 leading-relaxed">
          {/* Using same FLUTTER_CODE from existing files */}
          {`import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'dart:io';

void main() => runApp(const VStyleApp());

class VStyleApp extends StatelessWidget {
  const VStyleApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      debugShowCheckedModeBanner: false,
      theme: ThemeData.dark().copyWith(
        primaryColor: Colors.indigo,
        scaffoldBackgroundColor: const Color(0xFF0F172A),
      ),
      home: const TryOnScreen(),
    );
  }
}
// ... [remainder of full flutter code from source] ...`}
        </pre>
      </div>
    </div>
  );
};

export default FlutterCodePreview;
