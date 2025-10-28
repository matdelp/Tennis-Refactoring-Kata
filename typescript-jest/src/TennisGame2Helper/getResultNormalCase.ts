import { getStringMatchingScore } from "./getStringMatchingScore";

export const getResultNormalCase = (score1: number, score2: number): string => {
  let resultString1 = getStringMatchingScore(score1);
  let resultString2 = getStringMatchingScore(score2);
  const finalString = resultString1 + "-" + resultString2;
  return finalString;
};
