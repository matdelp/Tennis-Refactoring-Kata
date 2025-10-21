const RESULTTYPES = ["Love", "Fifteen", "Thirty", "Forty"];

export const getResultType = (score: number): string => {
  return RESULTTYPES[score];
};
