export const getWinnerDetail = (
  scorePlayer1: number,
  scorePlayer2: number
): string => {
  return (scorePlayer1 - scorePlayer2) * (scorePlayer1 - scorePlayer2) === 1
    ? "Advantage "
    : "Win for ";
};
