export const getWinCase = (
  score1: number,
  score2: number,
  player1: string,
  player2: string
): string => {
  const diff = score1 - score2;
  if (diff === 1) return `Advantage ${player1}`;
  if (diff === -1) return `Advantage ${player2}`;
  if (diff >= 2) return `Win for ${player1}`;
  return `Win for ${player2}`;
};
