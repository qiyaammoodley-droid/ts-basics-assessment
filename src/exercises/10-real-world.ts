/* ============================================================
 * EXERCISE 10
 * ============================================================ */

export type StudentRow = {
  id: number;
  name: string;
  email?: string;
  enrolment: "full-time" | "part-time";
  marks: number[];
};

export type ClassRoster = {
  courseCode: string;
  term: "2026-S1" | "2026-S2";
  students: StudentRow[];
};

export const roster: ClassRoster = {
  courseCode: "TS101",
  term: "2026-S1",
  students: [
    { id: 1, name: "Naledi", email: "naledi@x.com", enrolment: "full-time", marks: [88, 73, 95] },
    { id: 2, name: "Sipho", enrolment: "part-time", marks: [] },
    { id: 3, name: "Lerato", email: "lerato@x.com", enrolment: "full-time", marks: [60, 51] },
  ],
};

export function classAverages(
  r: ClassRoster
): { name: string; average: number }[] {
  return r.students.map((student) => ({
    name: student.name,
    average:
      student.marks.length === 0
        ? 0
        : student.marks.reduce((a, b) => a + b, 0) / student.marks.length,
  }));
}

export function partTimeNames(r: ClassRoster): string[] {
  return r.students
    .filter((student) => student.enrolment === "part-time")
    .map((student) => student.name);
}

export function emailOrFallback(student: StudentRow): string {
  return student.email ? student.email : "no-email";
}