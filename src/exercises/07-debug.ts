/* ============================================================
 * EXERCISE 7 — Debug the Types
 * ============================================================ */

export function buildReport(
  names: string[],
  marks: number[]
): Record<string, number> {
  const report: Record<string, number> = {};

  for (let i = 0; i < names.length; i++) {
    report[names[i]] = marks[i];
  }

  return report;
}

export function passingMarks(marks: number[]): number[] {
  return marks.filter((m) => m >= 50);
}

export function describe(student: {
  name: string;
  mark: number;
}): string {
  return `${student.name} scored ${student.mark}`;
}

export function highest(marks: number[]): number {
  if (marks.length === 0) {
    return 0;
  }

  let max = marks[0];

  for (const m of marks) {
    if (m > max) {
      max = m;
    }
  }

  return max;
}

export function lookup(
  sheet: Record<string, number>,
  code: string
): number | null {
  return code in sheet ? sheet[code] : null;
}