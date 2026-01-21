
import React from 'react';
import { StudyType } from './types';

export const STUDY_LABELS: Record<StudyType, string> = {
  [StudyType.TWO_MEANS]: '两独立样本均值比较',
  [StudyType.SINGLE_MEAN]: '单样本均值比较',
  [StudyType.TWO_PROPORTIONS]: '两独立样本比例比较',
  [StudyType.SINGLE_PROPORTION]: '单样本比例比较',
  [StudyType.CASE_CONTROL]: '病例对照研究',
  [StudyType.COHORT]: '队列研究'
};

export const STUDY_DESCRIPTIONS: Record<StudyType, string> = {
  [StudyType.TWO_MEANS]: '用于比较两个独立组（如试验组与对照组）的连续变量均值是否存在显著差异。',
  [StudyType.SINGLE_MEAN]: '用于将样本均值与已知的总体均值或参考值进行比较。',
  [StudyType.TWO_PROPORTIONS]: '用于比较两个独立组的率或构成比（如有效率、发病率）是否存在差异。',
  [StudyType.SINGLE_PROPORTION]: '用于将样本比例与已知的总体比例或目标值进行比较。',
  [StudyType.CASE_CONTROL]: '通过比较病例组和对照组的暴露率，计算样本量以检测特定的比值比 (OR)。',
  [StudyType.COHORT]: '通过比较暴露组和非暴露组的发病率，计算样本量以检测特定的相对危险度 (RR)。'
};
