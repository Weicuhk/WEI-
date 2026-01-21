
import React, { useState } from 'react';
import { getAIExplanation } from '../services/geminiService';
import { StudyType, CalculationInputs, CalculationResult } from '../types';

interface Props {
  type: StudyType;
  inputs: CalculationInputs;
  result: CalculationResult | null;
}

const AIExpert: React.FC<Props> = ({ type, inputs, result }) => {
  const [explanation, setExplanation] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleAskAI = async () => {
    if (!result) return;
    setLoading(true);
    const text = await getAIExplanation(type, inputs, result);
    setExplanation(text);
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-xl border border-indigo-100 shadow-sm mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-indigo-900 flex items-center">
          <svg className="w-5 h-5 mr-2 text-indigo-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
          </svg>
          AI 专家解读报告
        </h3>
        <button
          onClick={handleAskAI}
          disabled={loading || !result}
          className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
            loading ? 'bg-gray-200 text-gray-500' : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200'
          }`}
        >
          {loading ? '思考中...' : '生成解读报告'}
        </button>
      </div>

      {explanation ? (
        <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed bg-white/50 p-4 rounded-lg border border-white/50 whitespace-pre-wrap">
          {explanation}
        </div>
      ) : (
        <div className="text-sm text-indigo-500/70 py-8 text-center border-2 border-dashed border-indigo-200 rounded-lg">
          点击上方按钮，由 AI 统计专家为您解读计算参数与临床意义
        </div>
      )}
    </div>
  );
};

export default AIExpert;
