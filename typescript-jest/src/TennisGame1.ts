import { TennisGame } from "./TennisGame";
import { getScoreString, getTieCase, getWinCase } from "./TennisGame1Helpers";

export class TennisGame1 implements TennisGame {
  private score1: number = 0;
  private score2: number = 0;
  private player1: string;
  private player2: string;

  constructor(player1Name: string, player2Name: string) {
    this.player1 = player1Name;
    this.player2 = player2Name;
  }

  wonPoint(playerName: string): void {
    if (playerName === this.player1) {
      this.score1++;
      return;
    }
    this.score2++;
  }

  getScore(): string {
    if (this.score1 === this.score2) return getTieCase(this.score1);
    if (this.score1 >= 4 || this.score2 >= 4)
      return getWinCase(this.score1, this.score2, this.player1, this.player2);
    return getScoreString(this.score1, this.score2);
  }
}
