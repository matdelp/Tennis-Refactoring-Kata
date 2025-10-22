import { combineResults } from "./combineResults";
import { getResultType } from "./getResultType";

export const makeResultString = (
  scorePlayer1: number,
  scorePlayer2: number
) => {
  return combineResults(
    scorePlayer1,
    scorePlayer2,
    getResultType(scorePlayer1),
    getResultType(scorePlayer2)
  );
};
