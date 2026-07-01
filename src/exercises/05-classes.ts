/* ============================================================
 * EXERCISE 5 — Classes
 * ============================================================ */

export interface Averageable {
  average(): number;
}

export abstract class Assessment implements Averageable {
  public readonly title: string;
  protected scores: number[];

  constructor(title: string, scores: number[]) {
    this.title = title;
    this.scores = scores;
  }

  abstract weight(): number;

  total(): number {
    return this.scores.reduce((s, n) => s + n, 0);
  }

  average(): number {
    if (this.scores.length === 0) {
      return 0;
    }

    return this.total() / this.scores.length;
  }
}

export class Exam extends Assessment {
  weight(): number {
    return 0.6;
  }

  get weighted(): number {
    return this.average() * this.weight();
  }
}

export const midterm = new Exam("Midterm", [70, 90]);
midterm.average();

// @ts-expect-error 'scores' is protected and not accessible here
console.log(midterm.scores);

// @ts-expect-error cannot assign to readonly 'title'
midterm.title = "Changed";