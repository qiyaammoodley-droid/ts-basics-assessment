/* ============================================================
 * EXERCISE 1 — Types, Inference, Arrays & Tuples
 * ============================================================
 */

/* ---- 1a. Annotate. Pick the NARROWEST correct type. ---- */

export const courseName: string = "Full Stack Development";
export const totalModules: number = 12;
export const isEnrolled: boolean = true;

/* ---- 1b. Inference vs annotation ---- */

const inferredScore = 87;
const frozenScore = 87 as const;

export { inferredScore, frozenScore };

/*
Difference:
- inferredScore is inferred as type `number`, meaning it can later
  hold any number.
- frozenScore is inferred as the literal type `87`, meaning it can
  only ever be 87.

Literal types are useful when you want a value to stay constant,
such as fixed configuration values or status strings.
*/

/* ---- 1c. Arrays vs readonly arrays ---- */

export const moduleScores: number[] = [88, 73, 95, 60];

export const FIXED_WEIGHTS: readonly number[] = [0.2, 0.3, 0.5];

// @ts-expect-error cannot push onto a readonly array
FIXED_WEIGHTS.push(0.1);

/* ---- 1d. Tuples ---- */

export type StudentRecord = [string, number];

export const topStudent: StudentRecord = ["Lerato", 95];

export type GradedRow = [string, ...number[]];

export const row1: GradedRow = ["Thabo", 60, 75, 80];
export const row2: GradedRow = ["Sipho"];

// @ts-expect-error marks must be numbers
export const badRow: GradedRow = ["Naledi", "A+"];