import { getResultAdvantageCase } from "./getResultAdvantageCase";

export const getResultWinCase = (
  player1Score: number,
  player2Score: number
): string => {
  const diff = player1Score - player2Score;
  if (diff >= 2) return "Win for player1";
  if (diff === 1 || diff === 0 || diff === -1)
    return getResultAdvantageCase(player1Score, player2Score);
  return "Win for player2";
};
