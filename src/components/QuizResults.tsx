import React from 'react';
import { Question } from '../types';
import { CheckCircle2, XCircle, RefreshCw, Award } from 'lucide-react';

interface Props {
  questions: Question[];
  userAnswers: string[];
  onRestart: () => void;
}

export function QuizResults({ questions, userAnswers, onRestart }: Props) {
  const score = questions.reduce((acc, q, idx) => {
    return acc + (userAnswers[idx] === q.correctAnswer ? 1 : 0);
  }, 0);

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="space-y-8">
      {/* Score Summary */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-indigo-100 text-indigo-600 mb-4">
          <Award size={40} />
        </div>
        <h2 className="text-3xl font-bold text-slate-900 mb-2">Quiz Complete!</h2>
        <p className="text-lg text-slate-600 mb-6">
          You scored <span className="font-bold text-indigo-600">{score}</span> out of {questions.length} ({percentage}%)
        </p>
        <button
          onClick={onRestart}
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-xl transition-colors"
        >
          <RefreshCw size={20} />
          Take Another Quiz
        </button>
      </div>

      {/* Detailed Review */}
      <div className="space-y-6">
        <h3 className="text-xl font-semibold text-slate-800 px-2">Detailed Review</h3>
        {questions.map((q, idx) => {
          const isCorrect = userAnswers[idx] === q.correctAnswer;
          
          return (
            <div key={idx} className={`bg-white rounded-2xl shadow-sm border-2 p-6 ${
              isCorrect ? 'border-emerald-100' : 'border-red-100'
            }`}>
              <div className="flex items-start gap-4 mb-4">
                <div className="mt-1">
                  {isCorrect ? (
                    <CheckCircle2 className="text-emerald-500" size={24} />
                  ) : (
                    <XCircle className="text-red-500" size={24} />
                  )}
                </div>
                <div>
                  <h4 className="text-lg font-medium text-slate-900 mb-2">
                    {idx + 1}. {q.question}
                  </h4>
                  <div className="space-y-2 mb-4">
                    <div className="text-sm">
                      <span className="text-slate-500">Your answer: </span>
                      <span className={`font-medium ${isCorrect ? 'text-emerald-600' : 'text-red-600'}`}>
                        {userAnswers[idx] || 'No answer'}
                      </span>
                    </div>
                    {!isCorrect && (
                      <div className="text-sm">
                        <span className="text-slate-500">Correct answer: </span>
                        <span className="font-medium text-emerald-600">{q.correctAnswer}</span>
                      </div>
                    )}
                  </div>
                  <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-700 border border-slate-100">
                    <span className="font-semibold text-slate-900 block mb-1">Explanation:</span>
                    {q.explanation}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
