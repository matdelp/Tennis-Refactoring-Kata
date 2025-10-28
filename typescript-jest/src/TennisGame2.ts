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
    return getResultWinCase(this.player1Score, this.player2Score);
  }

  SetP1Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P1Score();
    }
  }

  SetP2Score(score: number): void {
    for (let i = 0; i < score; i++) {
      this.P2Score();
    }
  }

  P1Score(): void {
    this.player1Score++;
  }

  P2Score(): void {
    this.player2Score++;
  }

  wonPoint(player: string): void {
    if (player === "player1") this.P1Score();
    else this.P2Score();
  }
}
