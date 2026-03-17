import React, { useState } from 'react';
import { Question } from '../types';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface Props {
  questions: Question[];
  onComplete: (answers: string[]) => void;
  onCancel: () => void;
}

export function QuizTaker({ questions, onComplete, onCancel }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(new Array(questions.length).fill(''));

  const currentQuestion = questions[currentIndex];

  const handleSelect = (answer: string) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = answer;
    setAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(answers);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      {/* Progress Bar */}
      <div className="h-2 bg-slate-100 w-full">
        <div 
          className="h-full bg-indigo-600 transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <span className="text-sm font-medium text-slate-500 uppercase tracking-wider">
            Question {currentIndex + 1} of {questions.length}
          </span>
          <button onClick={onCancel} className="text-sm text-slate-400 hover:text-slate-600">
            Cancel Quiz
          </button>
        </div>

        <h2 className="text-2xl font-medium text-slate-900 mb-8 leading-relaxed">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3 mb-10">
          {currentQuestion.type === 'mcq' ? (
            currentQuestion.options?.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleSelect(option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  answers[currentIndex] === option
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-sm ${
                    answers[currentIndex] === option ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </div>
                  <span className="text-lg">{option}</span>
                </div>
              </button>
            ))
          ) : (
            ['True', 'False'].map((option) => (
              <button
                key={option}
                onClick={() => handleSelect(option)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                  answers[currentIndex] === option
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <span className="text-lg font-medium">{option}</span>
              </button>
            ))
          )}
        </div>

        <div className="flex justify-between items-center pt-6 border-t border-slate-100">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
              currentIndex === 0 
                ? 'text-slate-400 cursor-not-allowed' 
                : 'text-slate-700 hover:bg-slate-100'
            }`}
          >
            <ChevronLeft size={20} />
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!answers[currentIndex]}
            className={`flex items-center gap-2 px-8 py-3 rounded-lg font-medium transition-colors ${
              !answers[currentIndex]
                ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm'
            }`}
          >
            {currentIndex === questions.length - 1 ? 'Finish Quiz' : 'Next'}
            {currentIndex !== questions.length - 1 && <ChevronRight size={20} />}
          </button>
        </div>
      </div>
    </div>
  );
}
