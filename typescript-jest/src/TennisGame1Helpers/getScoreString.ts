import { getScoreName } from "./getScoreName";

export const getScoreString = (score1: number, score2: number): string => {
  return getScoreName(score1) + "-" + getScoreName(score2);
};
