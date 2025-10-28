import { TennisGame } from "./TennisGame";
import {
  getResultTieCase,
  getResultNormalCase,
  getResultWinCase,
} from "./TennisGame2Helper";

export class TennisGame2 implements TennisGame {
  player1Score: number = 0;
  player2Score: number = 0;

  player1result: string = "";
  player2result: string = "";

  private player1Name: string;
  private player2Name: string;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
  }

  getScore(): string {
    let score: string = "";
    if (this.player1Score === this.player2Score)
      return getResultTieCase(this.player1Score);

    if (this.player1Score <= 3 && this.player2Score <= 3) {
      return getResultNormalCase(this.player1Score, this.player2Score);
    }
    return getResultWinCase(
      this.player1Name,
      this.player2Name,
      this.player1Score,
      this.player2Score
    );
  }

  wonPoint(player: string): void {
    if (player === this.player1Name) this.player1Score++;
    else this.player2Score++;
  }
}
