
import React from 'react';
import { CalculationResult, StudyType } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface Props {
  result: CalculationResult | null;
  type: StudyType;
}

const ResultsDisplay: React.FC<Props> = ({ result, type }) => {
  if (!result) return null;

  const data = result.n2 > 0 
    ? [
        { name: '第1组 (n1)', value: result.n1 },
        { name: '第2组 (n2)', value: result.n2 }
      ]
    : [{ name: '总样本 (n)', value: result.n1 }];

  const COLORS = ['#3b82f6', '#60a5fa'];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-full">
      <h3 className="text-lg font-bold text-gray-800 mb-6 flex items-center">
        <span className="w-2 h-6 bg-blue-600 rounded-full mr-2"></span>
        计算结果
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="space-y-4">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-blue-600 font-medium mb-1">建议总样本量</p>
            <p className="text-4xl font-black text-blue-900">{result.total || result.n1}</p>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
              <p className="text-xs text-gray-500 mb-1">组 1 (n1)</p>
              <p className="text-xl font-bold text-gray-800">{result.n1}</p>
            </div>
            {result.n2 > 0 && (
              <div className="p-3 bg-gray-50 rounded-lg border border-gray-100">
                <p className="text-xs text-gray-500 mb-1">组 2 (n2)</p>
                <p className="text-xl font-bold text-gray-800">{result.n2}</p>
              </div>
            )}
          </div>

          <div className="text-xs text-gray-400 italic">
            * 提示：实际研究建议增加 10% - 20% 以应对可能的失访或剔除。
          </div>
        </div>

        <div className="h-48 md:h-full min-h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip cursor={{fill: 'transparent'}} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ResultsDisplay;
