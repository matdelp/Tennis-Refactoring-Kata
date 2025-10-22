import { TennisGame } from "./TennisGame";
import {
  hasNoWinner,
  isDeuce,
  makeResultString,
  makeWinnerString,
} from "./TennisGame3Helpers";

export class TennisGame3 implements TennisGame {
  private scorePlayer1: number = 0;
  private scorePlayer2: number = 0;

  constructor(private p1Name: string, private p2Name: string) {}

  getScore(): string {
    if (hasNoWinner(this.scorePlayer1, this.scorePlayer2)) {
      return makeResultString(this.scorePlayer1, this.scorePlayer2);
    }
    if (isDeuce(this.scorePlayer1, this.scorePlayer2)) return "Deuce";
    return makeWinnerString(
      this.scorePlayer1,
      this.scorePlayer2,
      this.p1Name,
      this.p2Name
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
