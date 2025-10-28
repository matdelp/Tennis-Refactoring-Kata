import { getStringMatchingScore } from "./getStringMatchingScore";

export const getResultTieCase = (player1Score: number): string => {
  if (player1Score < 3) {
    let resultString = getStringMatchingScore(player1Score);
    return (resultString += "-All");
  }
  return "Deuce";
};
