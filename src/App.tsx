/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { QuizGenerator } from './components/QuizGenerator';
import { QuizTaker } from './components/QuizTaker';
import { QuizResults } from './components/QuizResults';
import { Question } from './types';

export default function App() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizComplete, setQuizComplete] = useState(false);
  const [userAnswers, setUserAnswers] = useState<string[]>([]);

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

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white shadow-sm border-b border-slate-200 py-4 px-6">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600">MedQuiz AI</h1>
          <p className="text-sm text-slate-500">Community Medicine & Public Health</p>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        {!quizStarted && !isGenerating && (
          <QuizGenerator onGenerate={handleGenerate} setIsGenerating={setIsGenerating} />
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
