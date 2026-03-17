import React, { useState } from 'react';
import { topics } from '../data/content';
import { generateQuiz } from '../services/gemini';
import { Question } from '../types';
import { BookOpen, BrainCircuit, Target, ListChecks } from 'lucide-react';

interface Props {
  onGenerate: (questions: Question[]) => void;
  setIsGenerating: (isGenerating: boolean) => void;
  apiKey: string;
}

export function QuizGenerator({ onGenerate, setIsGenerating, apiKey }: Props) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [difficulty, setDifficulty] = useState('Medium');
  const [questionType, setQuestionType] = useState('Both');
  const [questionCount, setQuestionCount] = useState(10);
  const [error, setError] = useState('');

  const handleTopicToggle = (id: string) => {
    setSelectedTopics(prev => 
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (selectedTopics.length === 0) {
      setError('Please select at least one topic.');
      return;
    }
    setError('');
    setIsGenerating(true);

    try {
      const selectedContent = topics
        .filter(t => selectedTopics.includes(t.id))
        .map(t => `--- ${t.title} ---\n${t.content}`)
        .join('\n\n');

      const data = await generateQuiz(selectedContent, difficulty, questionType, questionCount, apiKey);
      if (data.questions && data.questions.length > 0) {
        onGenerate(data.questions);
      } else {
        setError('Failed to generate questions. Please try again.');
        setIsGenerating(false);
      }
    } catch (err) {
      console.error(err);
      setError('An error occurred while generating the quiz. Please check your API key.');
      setIsGenerating(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
      <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
        <BrainCircuit className="text-indigo-600" />
        Configure Your Quiz
      </h2>

      {error && (
        <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-lg border border-red-100">
          {error}
        </div>
      )}

      <div className="space-y-8">
        {/* Topics Selection */}
        <div>
          <h3 className="text-lg font-medium mb-3 flex items-center gap-2">
            <BookOpen size={20} className="text-slate-500" />
            Select Topics
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {topics.map(topic => (
              <label 
                key={topic.id} 
                className={`flex items-start p-4 rounded-xl border cursor-pointer transition-colors ${
                  selectedTopics.includes(topic.id) 
                    ? 'border-indigo-600 bg-indigo-50' 
                    : 'border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                }`}
              >
                <input 
                  type="checkbox" 
                  className="mt-1 mr-3 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-600"
                  checked={selectedTopics.includes(topic.id)}
                  onChange={() => handleTopicToggle(topic.id)}
                />
                <span className="font-medium text-slate-700">{topic.title}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Difficulty */}
          <div>
            <h3 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <Target size={16} />
              Difficulty
            </h3>
            <select 
              value={difficulty} 
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
          </div>

          {/* Question Type */}
          <div>
            <h3 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <ListChecks size={16} />
              Question Type
            </h3>
            <select 
              value={questionType} 
              onChange={(e) => setQuestionType(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none"
            >
              <option value="Both">Mix (MCQ & T/F)</option>
              <option value="MCQ">Multiple Choice Only</option>
              <option value="True/False">True/False Only</option>
            </select>
          </div>

          {/* Number of Questions */}
          <div>
            <h3 className="text-sm font-medium text-slate-700 mb-2 flex items-center gap-2">
              <ListChecks size={16} />
              Number of Questions
            </h3>
            <select 
              value={questionCount} 
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-600 focus:border-indigo-600 outline-none"
            >
              <option value={5}>5 Questions</option>
              <option value={10}>10 Questions</option>
              <option value={15}>15 Questions</option>
              <option value={20}>20 Questions</option>
            </select>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100">
          <button 
            onClick={handleGenerate}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl shadow-sm transition-colors flex justify-center items-center gap-2 text-lg"
          >
            <BrainCircuit size={24} />
            Generate Quiz
          </button>
        </div>
      </div>
    </div>
  );
}
