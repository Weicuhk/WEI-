
import React, { useState, useEffect } from 'react';
import { StudyType, CalculationInputs } from '../types';

interface Props {
  type: StudyType;
  onCalculate: (inputs: CalculationInputs) => void;
}

const CalculatorForm: React.FC<Props> = ({ type, onCalculate }) => {
  const [inputs, setInputs] = useState<CalculationInputs>({
    alpha: 0.05,
    power: 0.8,
    ratio: 1,
    sigma: 1,
    delta: 0.5,
    p1: 0.5,
    p2: 0.6,
    p0: 0.2,
    or: 2,
    rr: 2
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setInputs(prev => ({ ...prev, [name]: parseFloat(value) }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCalculate(inputs);
  };

  // Trigger initial calculation
  useEffect(() => {
    onCalculate(inputs);
  }, [type]);

  const renderField = (name: keyof CalculationInputs, label: string, step: string = "0.01", min: string = "0") => (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type="number"
        name={name}
        step={step}
        min={min}
        value={inputs[name] || ''}
        onChange={handleChange}
        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm transition-all"
      />
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {renderField("alpha", "显著性水平 (Alpha)", "0.001")}
        {renderField("power", "把握度 (Power)", "0.01")}
        
        {(type === StudyType.TWO_MEANS || type === StudyType.SINGLE_MEAN) && (
          <>
            {renderField("sigma", "标准差 (Sigma)")}
            {renderField("delta", "临床最小差异 (Delta)")}
          </>
        )}

        {type === StudyType.TWO_PROPORTIONS && (
          <>
            {renderField("p1", "组 1 预期比例 (P1)")}
            {renderField("p2", "组 2 预期比例 (P2)")}
          </>
        )}

        {type === StudyType.SINGLE_PROPORTION && (
          <>
            {renderField("p1", "预期比例 (P)")}
            {renderField("p0", "参考比例 (P0)")}
          </>
        )}

        {type === StudyType.CASE_CONTROL && (
          <>
            {renderField("p0", "对照组暴露率 (P0)")}
            {renderField("or", "预期比值比 (OR)")}
          </>
        )}

        {type === StudyType.COHORT && (
          <>
            {renderField("p0", "非暴露组发病率 (P0)")}
            {renderField("rr", "预期相对危险度 (RR)")}
          </>
        )}

        {type !== StudyType.SINGLE_MEAN && type !== StudyType.SINGLE_PROPORTION && (
          renderField("ratio", "样本比例 (n2/n1)", "0.1")
        )}
      </div>

      <button
        type="submit"
        className="mt-6 w-full bg-blue-600 text-white py-2.5 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
      >
        立即计算样本量
      </button>
    </form>
  );
};

export default CalculatorForm;
