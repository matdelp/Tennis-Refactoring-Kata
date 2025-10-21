export const combineResults = (
  scorePlayer1: number,
  scorePlayer2: number,
  resultStringP1: string,
  resultStringP2: string
): string => {
  return scorePlayer1 === scorePlayer2
    ? resultStringP1 + "-All"
    : resultStringP1 + "-" + resultStringP2;
};
