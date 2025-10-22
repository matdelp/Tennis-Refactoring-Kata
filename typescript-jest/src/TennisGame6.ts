import { TennisGame } from "./TennisGame";
import {
  getEndGameCase,
  getRegularCase,
  getTieCase,
} from "./TennisGame6Helpers";

export class TennisGame6 implements TennisGame {
  private player1Name: string;
  private player2Name: string;
  private player1Score: number;
  private player2Score: number;

  constructor(player1Name: string, player2Name: string) {
    this.player1Name = player1Name;
    this.player2Name = player2Name;
    this.player1Score = 0;
    this.player2Score = 0;
  }

  getScore(): string {
    if (this.player1Score == this.player2Score)
      return getTieCase(this.player1Score);
    if (this.player1Score >= 4 || this.player2Score >= 4)
      return getEndGameCase(
        this.player1Score,
        this.player1Name,
        this.player2Score,
        this.player2Name
      );
    return getRegularCase(this.player1Score, this.player2Score);
  }

  wonPoint(playerName: string): void {
    if (playerName === "player1") {
      this.player1Score++;
      return;
    }
    this.player2Score++;
  }
}
