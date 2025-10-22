import { getRegularScore } from "./getRegularScore";
import { buildFinalresult } from "./buildFinalResult";

export const getRegularCase = (
  player1Score: number,
  player2Score: number
): string => {
  return buildFinalresult(
    getRegularScore(player1Score),
    getRegularScore(player2Score)
  );
};
