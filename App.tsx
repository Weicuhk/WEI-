
import React, { useState, useEffect, useCallback } from 'react';
import { StudyType, CalculationInputs, CalculationResult, HistoryItem } from './types';
import { STUDY_LABELS, STUDY_DESCRIPTIONS } from './constants';
import { calculateSampleSize } from './utils/stats';
import CalculatorForm from './components/CalculatorForm';
import ResultsDisplay from './components/ResultsDisplay';
import AIExpert from './components/AIExpert';

const App: React.FC = () => {
  const [activeType, setActiveType] = useState<StudyType>(StudyType.TWO_MEANS);
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [currentInputs, setCurrentInputs] = useState<CalculationInputs | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  const handleCalculate = useCallback((inputs: CalculationInputs) => {
    const res = calculateSampleSize(activeType, inputs);
    setResult(res);
    setCurrentInputs(inputs);
  }, [activeType]);

  const saveToHistory = () => {
    if (result && currentInputs) {
      const newItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        type: activeType,
        inputs: { ...currentInputs },
        result: { ...result },
        timestamp: Date.now()
      };
      setHistory(prev => [newItem, ...prev].slice(0, 10)); // Keep last 10
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation / Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">StatSize <span className="text-blue-600 font-normal">样本量计算</span></h1>
            </div>
            <div className="hidden md:flex space-x-4">
              <a href="#" className="text-gray-500 hover:text-gray-700 text-sm font-medium">帮助文档</a>
              <a href="#" className="text-gray-500 hover:text-gray-700 text-sm font-medium">关于我们</a>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Sidebar: Study Selection */}
          <aside className="lg:col-span-1 space-y-2">
            <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-2">选择研究设计</h2>
            {Object.values(StudyType).map((type) => (
              <button
                key={type}
                onClick={() => setActiveType(type)}
                className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center group ${
                  activeType === type 
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-100' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border border-transparent'
                }`}
              >
                <span className="flex-1 text-sm font-medium">{STUDY_LABELS[type]}</span>
                <svg className={`w-4 h-4 ml-2 transition-transform ${activeType === type ? 'translate-x-1' : 'group-hover:translate-x-1'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            ))}

            <div className="mt-8 p-4 bg-yellow-50 rounded-xl border border-yellow-100">
              <h4 className="text-xs font-bold text-yellow-800 mb-2">💡 专家提示</h4>
              <p className="text-xs text-yellow-700 leading-relaxed">
                研究类型决定了所需的统计公式。均值比较适用于连续变量，比例比较适用于分类变量。
              </p>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">
            {/* Context Section */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">{STUDY_LABELS[activeType]}</h2>
              <p className="text-gray-500 text-sm leading-relaxed">{STUDY_DESCRIPTIONS[activeType]}</p>
            </div>

            {/* Calculator & Result Grid */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
              <CalculatorForm type={activeType} onCalculate={handleCalculate} />
              <ResultsDisplay result={result} type={activeType} />
            </div>

            {/* AI Explanation Section */}
            {currentInputs && (
              <AIExpert type={activeType} inputs={currentInputs} result={result} />
            )}

            {/* History Section (Optional) */}
            {history.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                  <h3 className="font-bold text-gray-800">历史计算</h3>
                  <button onClick={() => setHistory([])} className="text-xs text-red-500 hover:underline">清空记录</button>
                </div>
                <div className="divide-y divide-gray-100">
                  {history.map(item => (
                    <div key={item.id} className="px-6 py-3 flex justify-between items-center text-sm">
                      <span className="text-gray-600 font-medium">{STUDY_LABELS[item.type]}</span>
                      <div className="flex items-center space-x-4">
                        <span className="text-blue-600 font-bold">N={item.result.total || item.result.n1}</span>
                        <span className="text-gray-400 text-xs">{new Date(item.timestamp).toLocaleTimeString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="mt-12 py-8 bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-sm text-gray-400">© 2024 StatSize 临床研究实验室 | 仅供学术科研参考使用</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
