export const hasNoWinner = (
  scorePlayer1: number,
  scorePlayer2: number
): boolean => {
  return (
    scorePlayer1 < 4 && scorePlayer2 < 4 && !(scorePlayer1 + scorePlayer2 === 6)
  );
};
