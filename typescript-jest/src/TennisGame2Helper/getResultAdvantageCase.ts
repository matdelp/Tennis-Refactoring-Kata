export const getResultAdvantageCase = (
  player1Score: number,
  player2Score: number
): string => {
  if (player1Score > player2Score) return "Advantage player1";
  return "Advantage player2";
};
