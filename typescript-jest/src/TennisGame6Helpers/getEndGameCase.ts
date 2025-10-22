export const getEndGameCase = (
  player1Score: number,
  player1Name: string,
  player2Score: number,
  player2Name: string
): string => {
  const pointsDiff = player1Score - player2Score;

  if (pointsDiff === 1) return "Advantage " + player1Name;
  if (pointsDiff === -1) return "Advantage " + player2Name;
  if (pointsDiff >= 2) return "Win for " + player1Name;
  return "Win for " + player2Name;
};
