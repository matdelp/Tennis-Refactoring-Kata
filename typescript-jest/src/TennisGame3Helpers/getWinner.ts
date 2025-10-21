export const getWinner = (
  scorePlayer1: number,
  scorePlayer2: number,
  p1Name: string,
  p2Name: string
): string => {
  return scorePlayer1 > scorePlayer2 ? p1Name : p2Name;
};
