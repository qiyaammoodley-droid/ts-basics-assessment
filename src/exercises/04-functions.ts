import type { Student } from "./03-objects-interfaces.ts";

/* ---- 4a ---- */

export function average(...scores: number[]): number {
  if (scores.length === 0) return 0;
  return scores.reduce((sum, n) => sum + n, 0) / scores.length;
}

/* ---- 4b ---- */

export function greet(
  student: Student,
  greeting: string = "Hello"
): string {
  return `${greeting}, ${student.name}`;
}

/* ---- 4c ---- */

export function logResult(message: string): void {
  console.log(`[RESULT] ${message}`);
}

/* ---- 4d ---- */

export type ScoreTransformer = (score: number) => number;

export const curveUp: ScoreTransformer = (score) =>
  Math.min(score + 5, 100);

/* ---- 4e ---- */

export interface Validator {
  (mark: number): boolean;
  label: string;
}

const validator = ((mark: number) => mark >= 50) as Validator;

validator.label = "pass>=50";

export const passValidator = validator;