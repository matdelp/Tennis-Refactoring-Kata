import { getWinnerDetail } from "./getWinnerDetail";
import { getWinner } from "./getWinner";

export const makeWinnerString = (
  scorePlayer1: number,
  scorePlayer2: number,
  p1Name: string,
  p2Name: string
) => {
  return (
    getWinnerDetail(scorePlayer1, scorePlayer2) +
    getWinner(scorePlayer1, scorePlayer2, p1Name, p2Name)
  );
};
