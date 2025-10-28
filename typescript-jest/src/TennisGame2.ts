import { TennisGame } from "./TennisGame";
import { getResultTieCase, getResultNormalCase } from "./TennisGame2Helper";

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
    //   if (this.player1Score === 1) this.player1result = "Fifteen";
    //   if (this.player1Score === 2) this.player1result = "Thirty";
    //   if (this.player1Score === 3) this.player1result = "Forty";

    //   this.player2result = "Love";
    //   score = this.player1result + "-" + this.player2result;
    // }
    // if (this.player2Score > 0 && this.player1Score === 0) {
    //   if (this.player2Score === 1) this.player2result = "Fifteen";
    //   if (this.player2Score === 2) this.player2result = "Thirty";
    //   if (this.player2Score === 3) this.player2result = "Forty";

    //   this.player1result = "Love";
    //   score = this.player1result + "-" + this.player2result;
    // }

    // if (this.player1Score > this.player2Score && this.player1Score < 4) {
    //   if (this.player1Score === 2) this.player1result = "Thirty";
    //   if (this.player1Score === 3) this.player1result = "Forty";
    //   if (this.player2Score === 1) this.player2result = "Fifteen";
    //   if (this.player2Score === 2) this.player2result = "Thirty";
    //   score = this.player1result + "-" + this.player2result;
    // }
    // if (this.player2Score > this.player1Score && this.player2Score < 4) {
    //   if (this.player2Score === 2) this.player2result = "Thirty";
    //   if (this.player2Score === 3) this.player2result = "Forty";
    //   if (this.player1Score === 1) this.player1result = "Fifteen";
    //   if (this.player1Score === 2) this.player1result = "Thirty";
    //   score = this.player1result + "-" + this.player2result;
    // }

    if (this.player1Score > this.player2Score && this.player2Score >= 3) {
      score = "Advantage player1";
    }

    if (this.player2Score > this.player1Score && this.player1Score >= 3) {
      score = "Advantage player2";
    }

    if (
      this.player1Score >= 4 &&
      this.player2Score >= 0 &&
      this.player1Score - this.player2Score >= 2
    ) {
      score = "Win for player1";
    }
    if (
      this.player2Score >= 4 &&
      this.player1Score >= 0 &&
      this.player2Score - this.player1Score >= 2
    ) {
      score = "Win for player2";
    }
    return score;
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
