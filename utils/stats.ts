
import { StudyType, CalculationInputs, CalculationResult } from '../types';

// Z-table approximation for standard normal distribution
const getZ = (p: number): number => {
  // Simple approximations for common alpha/power levels
  // alpha=0.05 (two-tailed) -> Z=1.96
  // power=0.8 -> Z=0.8416
  // power=0.9 -> Z=1.2815
  
  if (p === 0.05) return 1.96;
  if (p === 0.01) return 2.576;
  if (p === 0.1) return 1.645;
  if (p === 0.8) return 0.8416;
  if (p === 0.9) return 1.2815;
  if (p === 0.95) return 1.645;

  // Simple Inverse Normal Approximation (Acklam's) - Simplified for brevity
  const q = p > 0.5 ? 1 - p : p;
  let z = 0;
  if (q > 0) {
    const t = Math.sqrt(-2 * Math.log(q));
    z = t - (2.30753 + 0.27061 * t) / (1 + 0.99229 * t + 0.04481 * t * t);
  }
  return p > 0.5 ? z : -z;
};

export const calculateSampleSize = (type: StudyType, inputs: CalculationInputs): CalculationResult => {
  const { alpha, power, sigma, delta, p1, p2, ratio = 1, or, rr, p0 } = inputs;
  const zAlpha = getZ(1 - alpha / 2); // Two-tailed
  const zBeta = getZ(power);

  let n1 = 0;
  let n2 = 0;

  switch (type) {
    case StudyType.TWO_MEANS: {
      const s = sigma || 1;
      const d = delta || 0.5;
      const k = ratio;
      // n1 = (z_alpha + z_beta)^2 * sigma^2 * (1 + 1/k) / delta^2
      n1 = Math.ceil(((zAlpha + zBeta) ** 2 * s * s * (1 + 1 / k)) / (d * d));
      n2 = Math.ceil(n1 * k);
      break;
    }
    case StudyType.TWO_PROPORTIONS: {
      const prop1 = p1 || 0.5;
      const prop2 = p2 || 0.6;
      const k = ratio;
      const avgP = (prop1 + k * prop2) / (1 + k);
      const term1 = zAlpha * Math.sqrt((1 + 1 / k) * avgP * (1 - avgP));
      const term2 = zBeta * Math.sqrt(prop1 * (1 - prop1) + (prop2 * (1 - prop2)) / k);
      n1 = Math.ceil(((term1 + term2) ** 2) / ((prop1 - prop2) ** 2));
      n2 = Math.ceil(n1 * k);
      break;
    }
    case StudyType.SINGLE_MEAN: {
      const s = sigma || 1;
      const d = delta || 0.5;
      n1 = Math.ceil(((zAlpha + zBeta) ** 2 * s * s) / (d * d));
      n2 = 0;
      break;
    }
    case StudyType.SINGLE_PROPORTION: {
      const prop1 = p1 || 0.5;
      const prop0 = p0 || 0.4;
      n1 = Math.ceil(((zAlpha * Math.sqrt(prop0 * (1 - prop0)) + zBeta * Math.sqrt(prop1 * (1 - prop1))) ** 2) / ((prop1 - prop0) ** 2));
      n2 = 0;
      break;
    }
    case StudyType.CASE_CONTROL: {
      // p0: Exposure rate in controls, or: Odds Ratio
      const pc = p0 || 0.2;
      const odds_c = pc / (1 - pc);
      const odds_case = odds_c * (or || 2);
      const p_case = odds_case / (1 + odds_case);
      const k = ratio;
      const avgP = (p_case + k * pc) / (1 + k);
      const term1 = zAlpha * Math.sqrt((1 + 1 / k) * avgP * (1 - avgP));
      const term2 = zBeta * Math.sqrt(p_case * (1 - p_case) + (pc * (1 - pc)) / k);
      n1 = Math.ceil(((term1 + term2) ** 2) / ((p_case - pc) ** 2));
      n2 = Math.ceil(n1 * k);
      break;
    }
    case StudyType.COHORT: {
      // p0: Incidence in unexposed, rr: Relative Risk
      const p_unexp = p0 || 0.1;
      const p_exp = p_unexp * (rr || 2);
      const k = ratio;
      const avgP = (p_exp + k * p_unexp) / (1 + k);
      const term1 = zAlpha * Math.sqrt((1 + 1 / k) * avgP * (1 - avgP));
      const term2 = zBeta * Math.sqrt(p_exp * (1 - p_exp) + (p_unexp * (1 - p_unexp)) / k);
      n1 = Math.ceil(((term1 + term2) ** 2) / ((p_exp - p_unexp) ** 2));
      n2 = Math.ceil(n1 * k);
      break;
    }
  }

  return {
    n1,
    n2,
    total: n1 + n2,
    description: `计算参数: Alpha=${alpha}, Power=${power}, 分配比例=${ratio || 1}`
  };
};
