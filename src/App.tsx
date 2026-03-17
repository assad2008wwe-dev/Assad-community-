/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { QuizGenerator } from './components/QuizGenerator';
import { QuizTaker } from './components/QuizTaker';
import { QuizResults } from './components/QuizResults';
import { Question } from './types';
import { KeyRound } from 'lucide-react';

export default function App() {
  const [apiKey, setApiKey] = useState('');
  const [isApiKeySet, setIsApiKeySet] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);

  useEffect(() => {
    const storedKey = localStorage.getItem('gemini_api_key');
    if (storedKey) {
      setApiKey(storedKey);
      setIsApiKeySet(true);
    }
  }, []);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      localStorage.setItem('gemini_api_key', apiKey.trim());
      setIsApiKeySet(true);
    }
  };

  const handleGenerate = async (generatedQuestions: Question[]) => {
    setQuestions(generatedQuestions);
    setQuizStarted(true);
    setQuizComplete(false);
    setUserAnswers(new Array(generatedQuestions.length).fill(''));
  };

  const handleComplete = (answers: string[]) => {
    setUserAnswers(answers);
    setQuizComplete(true);
  };

  const handleRestart = () => {
    setQuestions([]);
    setQuizStarted(false);
    setQuizComplete(false);
    setUserAnswers([]);
  };

  if (!isApiKeySet) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 max-w-md w-full">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
              <KeyRound size={32} />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">Welcome to MedQuiz AI</h2>
          <p className="text-center text-slate-600 mb-8">
            Please enter your Gemini API key to start generating quizzes.
          </p>
          <form onSubmit={handleSaveApiKey} className="space-y-4">
            <div>
              <label htmlFor="apiKey" className="block text-sm font-medium text-slate-700 mb-1">
                Gemini API Key
              </label>
              <input
                type="password"
                id="apiKey"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-colors"
            >
              Save & Continue
            </button>
          </form>
          <p className="text-xs text-center text-slate-500 mt-6">
            Your API key is stored locally in your browser and is never sent to our servers.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white shadow-sm border-b border-slate-200 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600">MedQuiz AI</h1>
          <div className="flex items-center gap-4">
            <p className="text-sm text-slate-500 hidden sm:block">Community Medicine & Public Health</p>
            <button 
              onClick={() => {
                localStorage.removeItem('gemini_api_key');
                setIsApiKeySet(false);
                setApiKey('');
              }}
              className="text-sm text-slate-500 hover:text-indigo-600 underline"
            >
              Change API Key
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        {!quizStarted && !isGenerating && (
          <QuizGenerator onGenerate={handleGenerate} setIsGenerating={setIsGenerating} apiKey={apiKey} />
        )}

        {isGenerating && (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
            <p className="text-lg text-slate-600">Generating your customized quiz...</p>
          </div>
        )}

        {quizStarted && !quizComplete && (
          <QuizTaker 
            questions={questions} 
            onComplete={handleComplete} 
            onCancel={handleRestart}
          />
        )}

        {quizComplete && (
          <QuizResults 
            questions={questions} 
            userAnswers={userAnswers} 
            onRestart={handleRestart} 
          />
        )}
      </main>
    </div>
  );
}
