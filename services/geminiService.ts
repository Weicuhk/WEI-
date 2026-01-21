
import { GoogleGenAI } from "@google/genai";
import { StudyType, CalculationInputs, CalculationResult } from "../types";
import { STUDY_LABELS } from "../constants";

export const getAIExplanation = async (
  type: StudyType, 
  inputs: CalculationInputs, 
  result: CalculationResult
): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  const prompt = `
    作为一名资深的临床统计学家，请解读以下样本量计算结果。
    
    研究类型: ${STUDY_LABELS[type]}
    输入参数: ${JSON.stringify(inputs)}
    计算结果: 每组样本量 n1=${result.n1}, n2=${result.n2}, 总计=${result.total}
    
    请提供以下内容：
    1. 计算结果的简要总结。
    2. 对该研究设计中关键参数（如效应量、Alpha、Power）的影响分析。
    3. 在实际研究实施中（如考虑失访率、分层采样等）的建议建议（通常增加10%-20%）。
    4. 一段符合学术论文撰写规范的“样本量计算”描述文字。
    
    请使用中文回答，保持专业且易于理解的语气。
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "无法生成解读，请稍后再试。";
  } catch (error) {
    console.error("AI Error:", error);
    return "AI 专家暂时无法连接，请检查您的设置。";
  }
};
