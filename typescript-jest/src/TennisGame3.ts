import { TennisGame } from "./TennisGame";
import {
  combineResults,
  getResultType,
  getWinner,
  getWinnerDetail,
  hasNoWinner,
  isDeuce,
} from "./TennisGame3Helpers";

export class TennisGame3 implements TennisGame {
  private scorePlayer1: number = 0;
  private scorePlayer2: number = 0;
  private p1Name: string;
  private p2Name: string;

  constructor(p1N: string, p2N: string) {
    this.p1Name = p1N;
    this.p2Name = p2N;
  }

  getScore(): string {
    if (hasNoWinner(this.scorePlayer1, this.scorePlayer2)) {
      return combineResults(
        this.scorePlayer1,
        this.scorePlayer2,
        getResultType(this.scorePlayer1),
        getResultType(this.scorePlayer2)
      );
    }
    if (isDeuce(this.scorePlayer1, this.scorePlayer2)) return "Deuce";
    return (
      getWinnerDetail(this.scorePlayer1, this.scorePlayer2) +
      getWinner(this.scorePlayer1, this.scorePlayer2, this.p1Name, this.p2Name)
    );
  }

  wonPoint(playerName: string): void {
    if (playerName === "player1") {
      this.scorePlayer1++;
      return;
    }
    this.scorePlayer2++;
  }
}
