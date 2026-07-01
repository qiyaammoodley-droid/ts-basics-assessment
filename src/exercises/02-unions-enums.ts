/* ============================================================
 * EXERCISE 2 — Unions, Literals, Enums & Narrowing
 * ============================================================ */

/* ---- 2a. Literal union ---- */

export type SubmissionStatus = "pending" | "graded" | "late";

export const ok: SubmissionStatus = "graded";

// @ts-expect-error "missing" is not a valid SubmissionStatus
export const bad: SubmissionStatus = "missing";

/* ---- 2b. Enum ---- */

export enum Grade {
  A,
  B,
  C,
  D,
  F,
}

export const passingGrade: Grade = Grade.B;

/* ---- 2c. Narrowing ---- */

const pad = (n: number): string => "STU-" + n.toString().padStart(4, "0");

export function formatId(id: number | string): string {
  if (typeof id === "number") {
    return pad(id);
  }

  return id.toUpperCase();
}

/* ---- 2d. Discriminated Union ---- */

export type Mark = {
  kind: "mark";
  value: number;
};

export type Letter = {
  kind: "letter";
  value: "A" | "B" | "C" | "D" | "F";
};

export type Entry = Mark | Letter;

export function toLetter(entry: Entry): "A" | "B" | "C" | "D" | "F" {
  if (entry.kind === "letter") {
    return entry.value;
  }

  if (entry.value >= 75) return "A";
  if (entry.value >= 70) return "B";
  if (entry.value >= 60) return "C";
  if (entry.value >= 50) return "D";

  return "F";
}