export const getTieCase = (player1Score: number): string => {
  switch (player1Score) {
    case 0:
      return "Love-All";

    case 1:
      return "Fifteen-All";

    case 2:
      return "Thirty-All";

    default:
      return "Deuce";
  }
};
