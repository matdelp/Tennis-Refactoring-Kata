export const getScoreName = (score: number): string => {
  switch (score) {
    case 0:
      return "Love";
    case 1:
      return "Fifteen";
    case 2:
      return "Thirty";
    default:
      return "Forty";
  }
};
